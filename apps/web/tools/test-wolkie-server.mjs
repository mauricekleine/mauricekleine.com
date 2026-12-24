import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { request as httpRequest } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const { createWolkieFetch, createWolkieHttpServer, parseHeadersFile } = await import("../src/wolkie-server.ts");

function makeFixtureSite() {
  const dir = mkdtempSync(join(tmpdir(), "wolkie-web-test-"));
  mkdirSync(join(dir, "essays", "demo"), { recursive: true });
  mkdirSync(join(dir, "buttons", "a"), { recursive: true });
  mkdirSync(join(dir, "fonts"), { recursive: true });
  mkdirSync(join(dir, ".well-known"), { recursive: true });

  writeFileSync(
    join(dir, "_headers"),
    [
      "/*",
      "  Strict-Transport-Security: max-age=31536000",
      "  X-Content-Type-Options: nosniff",
      "/essays/:slug/*",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/fonts/*",
      "  Access-Control-Allow-Origin: *",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/",
      '  Link: </.well-known/api-catalog>; rel="api-catalog"',
      '  Link: </index.md>; rel="alternate"; type="text/markdown"',
      "/.well-known/api-catalog",
      "  Content-Type: application/linkset+json",
      "/*.md",
      "  Content-Type: text/markdown; charset=utf-8",
    ].join("\n"),
  );
  writeFileSync(join(dir, "index.html"), "<!doctype html><h1>home</h1>");
  writeFileSync(join(dir, "index.md"), "# home\n");
  writeFileSync(join(dir, "about.html"), "<!doctype html><h1>about</h1>");
  writeFileSync(join(dir, "about.md"), "# about\n");
  writeFileSync(join(dir, "buttons.html"), "<!doctype html><h1>buttons</h1>");
  writeFileSync(join(dir, "buttons", "a", "plate.webp"), "fakewebp");
  writeFileSync(join(dir, "essays", "demo.html"), "<!doctype html><h1>demo essay</h1>");
  writeFileSync(join(dir, "essays", "demo.md"), "# demo essay\n");
  writeFileSync(join(dir, "essays", "demo", "01.webp"), "fakeimg");
  writeFileSync(join(dir, "fonts", "font.woff2"), "fakefont");
  writeFileSync(join(dir, ".well-known", "api-catalog"), JSON.stringify({ linkset: [] }));
  writeFileSync(join(dir, "404.html"), "<!doctype html><h1>lost</h1>");
  return dir;
}

function rawHttp(port, { method = "GET", path = "/", headers = {}, body } = {}) {
  return new Promise((resolvePromise, rejectPromise) => {
    const req = httpRequest({ host: "127.0.0.1", port, method, path, headers }, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => {
        resolvePromise({
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks).toString("utf8"),
        });
      });
    });
    req.on("error", rejectPromise);
    if (body) req.write(body);
    req.end();
  });
}

test("parseHeadersFile handles comments, params, wildcards, and repeated Link headers", () => {
  const rules = parseHeadersFile(`
# comment
/
  Link: </a.md>; rel="alternate"
  Link: </b.txt>; rel="llms-txt"
/essays/:slug/*
  Cache-Control: public, max-age=31536000, immutable
`);
  assert.equal(rules.length, 2);
  assert.equal(rules[0].headers.length, 2);
  assert.ok(rules[1].regex.test("/essays/my-post/01.webp"));
  assert.ok(!rules[1].regex.test("/essays/my-post"));
});

test("wolkie fetch serves pages, revalidation/304, alias 308s, Markdown, short links, headers, and 404s", async () => {
  const dir = makeFixtureSite();
  try {
    const fetchSite = createWolkieFetch(dir, {
      RESEND_API_KEY: "test",
      TURNSTILE_SECRET: "test",
      SUBSCRIBE_SECRET: "test",
    });
    const origin = "https://www.mauricekleine.com";

    // Home HTML + default revalidation Cache-Control + ETag + Link + security headers
    const home = await fetchSite(new Request(`${origin}/`));
    assert.equal(home.status, 200);
    assert.match(home.headers.get("content-type") ?? "", /^text\/html/);
    assert.equal(home.headers.get("cache-control"), "public, max-age=0, must-revalidate");
    const etag = home.headers.get("etag");
    assert.ok(etag && etag.startsWith('"') && etag.endsWith('"'), `expected ETag, got ${etag}`);
    assert.equal(home.headers.get("strict-transport-security"), "max-age=31536000");
    assert.equal(home.headers.get("x-content-type-options"), "nosniff");
    assert.match(home.headers.get("link") ?? "", /api-catalog/);
    assert.match(home.headers.get("link") ?? "", /index\.md/);
    assert.equal(await home.text(), "<!doctype html><h1>home</h1>");

    // Conditional request with matching ETag returns 304 Not Modified with empty body
    const notModified = await fetchSite(new Request(`${origin}/`, { headers: { "if-none-match": etag } }));
    assert.equal(notModified.status, 304);
    assert.equal(notModified.headers.get("etag"), etag);
    assert.equal(notModified.headers.get("cache-control"), "public, max-age=0, must-revalidate");
    assert.equal(await notModified.text(), "");

    // Markdown content negotiation
    const md = await fetchSite(new Request(`${origin}/about`, { headers: { accept: "text/markdown" } }));
    assert.equal(md.status, 200);
    assert.equal(md.headers.get("content-type"), "text/markdown; charset=utf-8");
    assert.equal(md.headers.get("link"), `<${origin}/about>; rel="canonical"`);
    assert.equal(await md.text(), "# about\n");

    // Permanent 308 redirects for HTML aliases
    for (const [alias, target] of [
      ["/index.html", "/"],
      ["/about.html", "/about"],
      ["/about/", "/about"],
      ["/essays/demo.html", "/essays/demo"],
      ["/essays/demo/", "/essays/demo"],
    ]) {
      const res = await fetchSite(new Request(`${origin}${alias}?q=1`));
      assert.equal(res.status, 308, alias);
      assert.equal(res.headers.get("location"), `${target}?q=1`, alias);
    }

    // Protocol-relative alias paths stay on origin and never emit //host redirects
    for (const [alias, expectedTarget] of [
      ["//about.html", "/about"],
      ["//about/", "/about"],
      ["///index.html", "/"],
      ["//essays/demo.html", "/essays/demo"],
    ]) {
      const res = await fetchSite(new Request(`${origin}${alias}?q=1`));
      assert.ok(res.status === 307 || res.status === 308, `expected redirect for ${alias}, got ${res.status}`);
      const loc = res.headers.get("location") ?? "";
      assert.equal(loc, `${expectedTarget}?q=1`, alias);
      assert.ok(!loc.startsWith("//"), `redirect must stay on origin: ${loc}`);
      assert.equal(new URL(loc, origin).origin, origin);
    }

    // Static asset delivery is limited to GET and HEAD
    const postAbout = await fetchSite(new Request(`${origin}/about`, { method: "POST" }));
    assert.equal(postAbout.status, 405);
    assert.equal(postAbout.headers.get("allow"), "GET, HEAD");
    assert.equal(await postAbout.text(), "");

    // Dynamic POST routes continue to work
    const postSubscribe = await fetchSite(
      new Request(`${origin}/subscribe`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: "not-an-email" }),
      }),
    );
    assert.equal(postSubscribe.status, 400);

    const apex = await fetchSite(new Request("https://mauricekleine.com/about"));
    assert.equal(apex.status, 200);
    assert.equal(apex.headers.get("location"), null);
    assert.equal(await apex.text(), "<!doctype html><h1>about</h1>");

    // mk.wtf buttons & short link
    const buttons = await fetchSite(new Request("https://mk.wtf/buttons"));
    assert.equal(buttons.status, 200);
    assert.equal(await buttons.text(), "<!doctype html><h1>buttons</h1>");

    const ghLink = await fetchSite(new Request("https://mk.wtf/gh"));
    assert.equal(ghLink.status, 302);
    assert.equal(ghLink.headers.get("location"), "https://github.com/mauricekleine");

    // _headers rules override default Cache-Control for fonts and .well-known/api-catalog
    const font = await fetchSite(new Request(`${origin}/fonts/font.woff2`));
    assert.equal(font.status, 200);
    assert.equal(font.headers.get("access-control-allow-origin"), "*");
    assert.equal(font.headers.get("cache-control"), "public, max-age=31536000, immutable");

    const catalog = await fetchSite(new Request(`${origin}/.well-known/api-catalog`));
    assert.equal(catalog.status, 200);
    assert.equal(catalog.headers.get("content-type"), "application/linkset+json");

    // Missing essay image must NOT inherit immutable caching
    const missingImg = await fetchSite(new Request(`${origin}/essays/missing/01.webp`));
    assert.equal(missingImg.status, 404);
    assert.equal(missingImg.headers.get("cache-control"), "public, max-age=0, must-revalidate");
    assert.equal(await missingImg.text(), "<!doctype html><h1>lost</h1>");

    // Internal _headers file cannot be fetched directly
    const headersFile = await fetchSite(new Request(`${origin}/_headers`));
    assert.equal(headersFile.status, 404);

    // HEAD returns empty body with headers
    const head = await fetchSite(new Request(`${origin}/about`, { method: "HEAD" }));
    assert.equal(head.status, 200);
    assert.equal(await head.text(), "");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("HTTP server catches rejected request conversions (TRACE, malformed host) and stays alive", async () => {
  const dir = makeFixtureSite();
  const server = createWolkieHttpServer(dir);
  await new Promise((resolvePromise) => server.listen(0, "127.0.0.1", resolvePromise));
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;

  try {
    // TRACE throws in undici/Node fetch Request constructor -> must return 405, not crash
    const traceRes = await rawHttp(port, {
      method: "TRACE",
      path: "/",
      headers: { host: "www.mauricekleine.com" },
    });
    assert.equal(traceRes.status, 405);
    assert.equal(traceRes.headers["x-content-type-options"], "nosniff");

    // Malformed X-Forwarded-Host -> must return 400, not crash
    const badHost = await rawHttp(port, {
      method: "GET",
      path: "/",
      headers: { "x-forwarded-host": "evil.test/inject" },
    });
    assert.equal(badHost.status, 400);

    // Protocol-relative request path over real HTTP stays on origin
    const protoRel = await rawHttp(port, {
      method: "GET",
      path: "//about.html",
      headers: { host: "www.mauricekleine.com" },
    });
    assert.ok(protoRel.status === 307 || protoRel.status === 308);
    assert.equal(protoRel.headers.location, "/about");

    // POST to static HTML over real HTTP returns 405
    const postStatic = await rawHttp(port, {
      method: "POST",
      path: "/about",
      headers: { host: "www.mauricekleine.com" },
    });
    assert.equal(postStatic.status, 405);
    assert.equal(postStatic.headers.allow, "GET, HEAD");

    // Server still answers the next normal request with 200
    const nextOk = await rawHttp(port, {
      method: "GET",
      path: "/",
      headers: { host: "www.mauricekleine.com" },
    });
    assert.equal(nextOk.status, 200);
    assert.equal(nextOk.headers["cache-control"], "public, max-age=0, must-revalidate");
    assert.ok(nextOk.headers.etag);
    assert.equal(nextOk.body, "<!doctype html><h1>home</h1>");
  } finally {
    server.closeAllConnections();
    await new Promise((resolvePromise) => server.close(resolvePromise));
    rmSync(dir, { recursive: true, force: true });
  }
});
