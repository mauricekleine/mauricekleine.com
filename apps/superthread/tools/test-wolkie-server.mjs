import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { request as httpRequest } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const { createWolkieFetch, createWolkieHttpServer, parseHeadersFile } = await import("../src/wolkie-server.ts");

function makeFixtureSite() {
  const dir = mkdtempSync(join(tmpdir(), "wolkie-superthread-test-"));
  mkdirSync(join(dir, "api"), { recursive: true });
  mkdirSync(join(dir, "components"), { recursive: true });
  mkdirSync(join(dir, "fonts"), { recursive: true });
  mkdirSync(join(dir, "marks", "orbit"), { recursive: true });
  mkdirSync(join(dir, "r", "v", "2.17.0"), { recursive: true });

  writeFileSync(
    join(dir, "_headers"),
    [
      "/*",
      "  Strict-Transport-Security: max-age=31536000",
      "  X-Content-Type-Options: nosniff",
      "  Referrer-Policy: strict-origin-when-cross-origin",
      "/r/:file",
      "  Access-Control-Allow-Origin: *",
      "  Cache-Control: public, max-age=300, must-revalidate",
      "/marks/*",
      "  Access-Control-Allow-Origin: *",
      "  Cache-Control: public, max-age=86400",
      "/marks/PROVENANCE.json",
      "  ! Cache-Control",
      "  Cache-Control: public, max-age=300, must-revalidate",
      "/api/deploy.json",
      "  Cache-Control: no-store",
    ].join("\n"),
  );
  writeFileSync(join(dir, "index.html"), "<!doctype html><h1>superthread</h1>");
  writeFileSync(join(dir, "components", "button.html"), "<!doctype html><h1>button</h1>");
  writeFileSync(join(dir, "fonts", "unbounded-300.woff2"), "ofl-font");
  writeFileSync(join(dir, "fonts", "supreme-400.woff2"), "itf-font");
  writeFileSync(join(dir, "marks", "orbit", "orbit.svg"), "<svg/>");
  writeFileSync(join(dir, "marks", "PROVENANCE.json"), '{"marks":[]}');
  writeFileSync(join(dir, "r", "registry.json"), '{"items":[]}');
  writeFileSync(join(dir, "r", "v", "2.17.0", "button.json"), '{"name":"button"}');
  writeFileSync(join(dir, "api", "deploy.json"), '{"sha":"abc123"}');
  writeFileSync(join(dir, "404.html"), "<!doctype html><h1>not found</h1>");
  return dir;
}

function rawHttp(port, { method = "GET", path = "/", headers = {} } = {}) {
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
    req.end();
  });
}

test("parseHeadersFile handles comments, params, wildcards, and negated header removals", () => {
  const rules = parseHeadersFile(`
# comment
/marks/*
  Cache-Control: public, max-age=86400
/marks/PROVENANCE.json
  ! Cache-Control
  Cache-Control: public, max-age=300, must-revalidate
`);
  assert.equal(rules.length, 2);
  assert.deepEqual(rules[1].operations, [
    { op: "delete", name: "Cache-Control" },
    { op: "set", name: "Cache-Control", value: "public, max-age=300, must-revalidate" },
  ]);
  assert.ok(rules[0].regex.test("/marks/orbit/orbit.svg"));
});

test("wolkie fetch serves prerendered pages, _headers overrides, font CORS, snapshots, and 404s", async () => {
  const dir = makeFixtureSite();
  try {
    const fetchSite = createWolkieFetch(dir);
    const origin = "https://superthread.mauricekleine.com";

    // Prerendered home + ETag / 304 revalidation
    const home = await fetchSite(new Request(`${origin}/`));
    assert.equal(home.status, 200);
    assert.match(home.headers.get("content-type") ?? "", /^text\/html/);
    assert.equal(home.headers.get("strict-transport-security"), "max-age=31536000");
    assert.equal(home.headers.get("x-content-type-options"), "nosniff");
    const etag = home.headers.get("etag");
    assert.ok(etag);
    assert.equal(await home.text(), "<!doctype html><h1>superthread</h1>");

    const notModified = await fetchSite(new Request(`${origin}/`, { headers: { "if-none-match": etag } }));
    assert.equal(notModified.status, 304);
    assert.equal(await notModified.text(), "");

    // Extensionless HTML route
    const buttonPage = await fetchSite(new Request(`${origin}/components/button`));
    assert.equal(buttonPage.status, 200);
    assert.equal(await buttonPage.text(), "<!doctype html><h1>button</h1>");

    // /marks/* vs /marks/PROVENANCE.json (! Cache-Control override)
    const mark = await fetchSite(new Request(`${origin}/marks/orbit/orbit.svg`));
    assert.equal(mark.status, 200);
    assert.equal(mark.headers.get("cache-control"), "public, max-age=86400");
    assert.equal(mark.headers.get("access-control-allow-origin"), "*");

    const provenance = await fetchSite(new Request(`${origin}/marks/PROVENANCE.json`));
    assert.equal(provenance.status, 200);
    assert.equal(provenance.headers.get("cache-control"), "public, max-age=300, must-revalidate");
    assert.equal(provenance.headers.get("access-control-allow-origin"), "*");

    // /api/deploy.json is never cached
    const deploy = await fetchSite(new Request(`${origin}/api/deploy.json`));
    assert.equal(deploy.status, 200);
    assert.equal(deploy.headers.get("cache-control"), "no-store");

    // OFL font goes to any origin
    const ofl = await fetchSite(
      new Request(`${origin}/fonts/unbounded-300.woff2`, { headers: { origin: "https://example.com" } }),
    );
    assert.equal(ofl.status, 200);
    assert.equal(ofl.headers.get("access-control-allow-origin"), "*");
    assert.equal(ofl.headers.get("cache-control"), "public, max-age=31536000, immutable");
    assert.equal(ofl.headers.get("vary"), "Origin");

    // ITF font echoes own origins and withholds ACAO from foreign origins
    const itfOwn = await fetchSite(
      new Request(`${origin}/fonts/supreme-400.woff2`, { headers: { origin: "https://mauricekleine.com" } }),
    );
    assert.equal(itfOwn.status, 200);
    assert.equal(itfOwn.headers.get("access-control-allow-origin"), "https://mauricekleine.com");

    const itfForeign = await fetchSite(
      new Request(`${origin}/fonts/supreme-400.woff2`, { headers: { origin: "https://example.com" } }),
    );
    assert.equal(itfForeign.status, 200);
    assert.equal(itfForeign.headers.get("access-control-allow-origin"), null);

    // Snapshot hit vs miss
    const snapHit = await fetchSite(new Request(`${origin}/r/v/2.17.0/button.json`));
    assert.equal(snapHit.status, 200);
    assert.equal(snapHit.headers.get("cache-control"), "public, max-age=31536000, immutable");
    assert.equal(snapHit.headers.get("access-control-allow-origin"), "*");

    const snapMiss = await fetchSite(new Request(`${origin}/r/v/2.17.0/missing.json`));
    assert.equal(snapMiss.status, 404);
    assert.equal(snapMiss.headers.get("cache-control"), "no-store");
    assert.equal(snapMiss.headers.get("access-control-allow-origin"), "*");

    // Internal _headers file is never exposed
    const blocked = await fetchSite(new Request(`${origin}/_headers`));
    assert.equal(blocked.status, 404);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("wolkie HTTP server enforces method and host boundaries", async () => {
  const dir = makeFixtureSite();
  const server = createWolkieHttpServer(dir);
  await new Promise((resolvePromise) => server.listen(0, "127.0.0.1", resolvePromise));
  const { port } = server.address();

  try {
    const ok = await rawHttp(port, {
      path: "/r/registry.json",
      headers: { host: "superthread.mauricekleine.com" },
    });
    assert.equal(ok.status, 200);
    assert.equal(ok.headers["access-control-allow-origin"], "*");
    assert.equal(ok.headers["cache-control"], "public, max-age=300, must-revalidate");
    assert.equal(ok.body, '{"items":[]}');

    const trace = await rawHttp(port, { method: "TRACE", path: "/" });
    assert.equal(trace.status, 405);

    const post = await rawHttp(port, { method: "POST", path: "/" });
    assert.equal(post.status, 405);
  } finally {
    await new Promise((resolvePromise) => server.close(resolvePromise));
    rmSync(dir, { recursive: true, force: true });
  }
});
