import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath, pathToFileURL } from "node:url";
import { handleSiteRequest, type WorkerEnv } from "./server-behavior.ts";

const securityHeaders = {
  "strict-transport-security": "max-age=31536000",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
};

const mimeTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

const multiValueHeaders = new Set(["link", "set-cookie", "vary"]);

export interface HeaderRule {
  pattern: string;
  regex: RegExp;
  headers: Array<[string, string]>;
}

function compileHeaderPattern(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  const withParams = escaped.replace(/:([A-Za-z0-9_]+)/g, "[^/]+").replace(/\*/g, ".*");
  return new RegExp(`^${withParams}$`);
}

export function parseHeadersFile(contents: string): HeaderRule[] {
  const rules: HeaderRule[] = [];
  let current: HeaderRule | null = null;

  for (const rawLine of contents.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (!rawLine.startsWith(" ") && !rawLine.startsWith("\t")) {
      current = { pattern: trimmed, regex: compileHeaderPattern(trimmed), headers: [] };
      rules.push(current);
      continue;
    }

    if (!current) continue;
    const colon = trimmed.indexOf(":");
    if (colon <= 0) continue;
    const name = trimmed.slice(0, colon).trim();
    const value = trimmed.slice(colon + 1).trim();
    if (name && value) current.headers.push([name, value]);
  }

  return rules;
}

function applyHeaderRules(headers: Headers, pathname: string, rules: HeaderRule[]): void {
  for (const rule of rules) {
    if (!rule.regex.test(pathname)) continue;
    for (const [name, value] of rule.headers) {
      if (multiValueHeaders.has(name.toLowerCase())) {
        headers.append(name, value);
      } else {
        headers.set(name, value);
      }
    }
  }
}

function isRegularFile(path: string): boolean {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

function safeResolve(root: string, relPath: string): string | null {
  const clean = relPath.replace(/^\/+/, "");
  if (!clean || clean.includes("\0") || clean.includes("\\")) return null;
  const full = resolve(root, clean);
  if (full !== root && !full.startsWith(root + sep)) return null;
  return full;
}

function mimeForPath(filePath: string): string {
  return mimeTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

function isBlockedAssetPath(pathname: string): boolean {
  return pathname === "/_headers" || pathname === "/.assetsignore" || pathname.endsWith("/_headers");
}

function fileResponse(filePath: string, pathname: string, rules: HeaderRule[], method: string, status = 200): Response {
  const stat = statSync(filePath);
  const headers = new Headers({
    "content-type": mimeForPath(filePath),
    "content-length": String(stat.size),
  });
  applyHeaderRules(headers, pathname, rules);

  if (method === "HEAD") {
    return new Response(null, { status, headers });
  }
  const stream = Readable.toWeb(createReadStream(filePath)) as unknown as ReadableStream;
  return new Response(stream, { status, headers });
}

function redirectResponse(targetPath: string, search: string, rules: HeaderRule[], pathname: string): Response {
  const headers = new Headers({ location: `${targetPath}${search}` });
  applyHeaderRules(headers, pathname, rules);
  return new Response(null, { status: 307, headers });
}

export function createStaticAssets(assetsDir: string): WorkerEnv["ASSETS"] {
  const root = resolve(assetsDir);
  const headersPath = resolve(root, "_headers");
  const rules = isRegularFile(headersPath) ? parseHeadersFile(readFileSync(headersPath, "utf8")) : [];
  const notFoundFile = resolve(root, "404.html");

  const notFoundResponse = (pathname: string, method: string): Response => {
    if (isRegularFile(notFoundFile)) {
      return fileResponse(notFoundFile, pathname, rules, method, 404);
    }
    const headers = new Headers({ "content-type": "text/plain; charset=utf-8" });
    applyHeaderRules(headers, pathname, rules);
    return new Response(method === "HEAD" ? null : "Not Found", { status: 404, headers });
  };

  return {
    async fetch(input: Request | URL): Promise<Response> {
      const request = input instanceof Request ? input : new Request(input);
      const method = request.method.toUpperCase();
      const url = new URL(request.url);

      let pathname: string;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        return notFoundResponse(url.pathname, method);
      }

      if (isBlockedAssetPath(pathname)) {
        return notFoundResponse(pathname, method);
      }

      // Root path -> index.html
      if (pathname === "/") {
        const indexFile = resolve(root, "index.html");
        return isRegularFile(indexFile) ? fileResponse(indexFile, "/", rules, method) : notFoundResponse("/", method);
      }

      // /index and /index.html redirect to / (auto-trailing-slash htmlHandling)
      if (pathname === "/index" || pathname === "/index.html") {
        const indexFile = resolve(root, "index.html");
        if (isRegularFile(indexFile)) {
          return redirectResponse("/", url.search, rules, pathname);
        }
      }

      // /foo.html redirects to /foo when foo.html exists
      if (pathname.endsWith(".html")) {
        const htmlFile = safeResolve(root, pathname);
        if (htmlFile && isRegularFile(htmlFile)) {
          const cleanTarget = pathname.slice(0, -".html".length) || "/";
          return redirectResponse(cleanTarget, url.search, rules, pathname);
        }
      }

      // Trailing slash handling: prefer dir/index.html, else redirect to /foo if foo.html exists
      if (pathname.endsWith("/")) {
        const withoutSlash = pathname.slice(0, -1);
        const dirIndex = safeResolve(root, `${withoutSlash}/index.html`);
        if (dirIndex && isRegularFile(dirIndex)) {
          return fileResponse(dirIndex, pathname, rules, method);
        }
        const siblingHtml = safeResolve(root, `${withoutSlash}.html`);
        if (siblingHtml && isRegularFile(siblingHtml)) {
          return redirectResponse(withoutSlash || "/", url.search, rules, pathname);
        }
        return notFoundResponse(pathname, method);
      }

      // Exact file match
      const exactFile = safeResolve(root, pathname);
      if (exactFile && isRegularFile(exactFile)) {
        return fileResponse(exactFile, pathname, rules, method);
      }

      // Extensionless HTML file (/about -> about.html, /buttons -> buttons.html)
      const htmlFile = safeResolve(root, `${pathname}.html`);
      if (htmlFile && isRegularFile(htmlFile)) {
        return fileResponse(htmlFile, pathname, rules, method);
      }

      // Directory with index.html -> 307 redirect to trailing slash
      const dirIndex = safeResolve(root, `${pathname}/index.html`);
      if (dirIndex && isRegularFile(dirIndex)) {
        return redirectResponse(`${pathname}/`, url.search, rules, pathname);
      }

      return notFoundResponse(pathname, method);
    },
  };
}

export function defaultAssetsDir(): string {
  const webRoot = fileURLToPath(new URL("..", import.meta.url));
  const cfAssets = resolve(webRoot, ".cloudflare/output/v0/workers/default/assets");
  if (existsSync(cfAssets)) return cfAssets;
  return resolve(webRoot, "dist/client");
}

export function createWolkieFetch(
  assetsDir = defaultAssetsDir(),
  envOverrides: Partial<Omit<WorkerEnv, "ASSETS">> = {},
): (request: Request) => Promise<Response> {
  const env: WorkerEnv = {
    ASSETS: createStaticAssets(assetsDir),
    RESEND_API_KEY: envOverrides.RESEND_API_KEY ?? process.env.RESEND_API_KEY,
    RESEND_SEGMENT_ID: envOverrides.RESEND_SEGMENT_ID ?? process.env.RESEND_SEGMENT_ID,
    TURNSTILE_SECRET: envOverrides.TURNSTILE_SECRET ?? process.env.TURNSTILE_SECRET,
    SUBSCRIBE_SECRET: envOverrides.SUBSCRIBE_SECRET ?? process.env.SUBSCRIBE_SECRET,
  };

  return async (request: Request): Promise<Response> => {
    const response = await handleSiteRequest(request, env);
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(securityHeaders)) {
      headers.set(name, value);
    }
    return new Response(response.body, { status: response.status, headers });
  };
}

function incomingToRequest(req: IncomingMessage): Request {
  const forwardedHost = req.headers["x-forwarded-host"];
  const rawHost =
    (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost)?.split(",")[0]?.trim() ||
    req.headers.host ||
    "localhost";
  const forwardedProto = req.headers["x-forwarded-proto"];
  const proto = (Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto)?.split(",")[0]?.trim() || "https";

  const url = `${proto}://${rawHost}${req.url || "/"}`;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) headers.append(key, item);
    } else {
      headers.set(key, value);
    }
  }

  const method = (req.method || "GET").toUpperCase();
  if (method === "GET" || method === "HEAD") {
    return new Request(url, { method, headers });
  }
  const body = Readable.toWeb(req) as unknown as ReadableStream;
  const init: RequestInit & { duplex: "half" } = {
    method,
    headers,
    body,
    duplex: "half",
  };
  return new Request(url, init);
}

async function writeResponse(res: ServerResponse, response: Response): Promise<void> {
  const outHeaders: Record<string, string | string[]> = {};
  const setCookies = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
  for (const [key, value] of response.headers.entries()) {
    if (key.toLowerCase() === "set-cookie") continue;
    const prev = outHeaders[key];
    if (prev === undefined) {
      outHeaders[key] = value;
    } else if (Array.isArray(prev)) {
      prev.push(value);
    } else {
      outHeaders[key] = [prev, value];
    }
  }
  if (setCookies.length > 0) {
    outHeaders["set-cookie"] = setCookies;
  }

  res.writeHead(response.status, outHeaders);
  if (!response.body) {
    res.end();
    return;
  }
  const reader = response.body.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!res.write(value)) {
        await new Promise<void>((resolveDrain) => res.once("drain", resolveDrain));
      }
    }
  } finally {
    reader.releaseLock();
    res.end();
  }
}

export function startServer(assetsDir = defaultAssetsDir()): void {
  const fetchHandler = createWolkieFetch(assetsDir);
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "0.0.0.0";

  const server = createServer((req, res) => {
    const request = incomingToRequest(req);
    fetchHandler(request)
      .then((response) => writeResponse(res, response))
      .catch((error) => {
        console.error("wolkie server error:", error);
        if (!res.headersSent) {
          res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
        }
        res.end("Internal Server Error");
      });
  });

  server.listen(port, host, () => {
    console.log(`mauricekleine.com listening on http://${host}:${port} (assets: ${assetsDir})`);
  });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  startServer();
}
