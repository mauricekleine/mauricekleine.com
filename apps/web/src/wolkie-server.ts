import { createHash } from "node:crypto";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { extname, relative, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath, pathToFileURL } from "node:url";
import { handleSiteRequest, type WorkerEnv } from "./server-behavior.ts";

const securityHeaders = {
  "strict-transport-security": "max-age=31536000",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
};

const forbiddenFetchMethods = new Set(["CONNECT", "TRACE", "TRACK"]);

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

function canonicalAssetPath(root: string, filePath: string): string {
  const rel = relative(root, filePath).split(sep).join("/");
  return `/${rel.replace(/^\/+/, "")}`;
}

function mimeForPath(filePath: string): string {
  return mimeTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

function isBlockedAssetPath(pathname: string): boolean {
  return pathname === "/_headers" || pathname === "/.assetsignore" || pathname.endsWith("/_headers");
}

function etagMatches(ifNoneMatch: string | null, etag: string): boolean {
  if (!ifNoneMatch) return false;
  const stripWeak = (tag: string) => tag.trim().replace(/^W\//, "");
  const target = stripWeak(etag);
  return ifNoneMatch.split(",").some((part) => {
    const candidate = part.trim();
    return candidate === "*" || stripWeak(candidate) === target;
  });
}

function redirectResponse(targetPath: string, search: string, rules: HeaderRule[], pathname: string): Response {
  const safeTarget = `/${targetPath.replace(/^\/+/, "")}`;
  const headers = new Headers({ location: `${safeTarget}${search}` });
  applyHeaderRules(headers, pathname, rules);
  return new Response(null, { status: 307, headers });
}

export function createStaticAssets(assetsDir: string): WorkerEnv["ASSETS"] {
  const root = resolve(assetsDir);
  const headersPath = resolve(root, "_headers");
  const rules = isRegularFile(headersPath) ? parseHeadersFile(readFileSync(headersPath, "utf8")) : [];
  const notFoundFile = resolve(root, "404.html");
  const etagCache = new Map<string, string>();

  const etagForFile = (filePath: string): string => {
    const cached = etagCache.get(filePath);
    if (cached) return cached;
    const digest = createHash("sha256").update(readFileSync(filePath)).digest("hex").slice(0, 16);
    const tag = `"${digest}"`;
    etagCache.set(filePath, tag);
    return tag;
  };

  const fileResponse = (
    filePath: string,
    pathname: string,
    request: Request,
    method: string,
    status = 200,
  ): Response => {
    const stat = statSync(filePath);
    const headers = new Headers({
      "content-type": mimeForPath(filePath),
      "cache-control": "public, max-age=0, must-revalidate",
    });
    const etag = status === 200 ? etagForFile(filePath) : null;
    if (etag) {
      headers.set("etag", etag);
    }
    applyHeaderRules(headers, pathname, rules);

    if (status === 200 && etag && etagMatches(request.headers.get("if-none-match"), etag)) {
      return new Response(null, { status: 304, headers });
    }

    headers.set("content-length", String(stat.size));
    if (method === "HEAD") {
      return new Response(null, { status, headers });
    }
    const stream = Readable.toWeb(createReadStream(filePath)) as unknown as ReadableStream;
    return new Response(stream, { status, headers });
  };

  const notFoundResponse = (pathname: string, request: Request, method: string): Response => {
    if (isRegularFile(notFoundFile)) {
      return fileResponse(notFoundFile, pathname, request, method, 404);
    }
    const headers = new Headers({
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    });
    applyHeaderRules(headers, pathname, rules);
    return new Response(method === "HEAD" ? null : "Not Found", { status: 404, headers });
  };

  return {
    async fetch(input: Request | URL): Promise<Response> {
      const request = input instanceof Request ? input : new Request(input);
      const method = request.method.toUpperCase();
      if (method !== "GET" && method !== "HEAD") {
        return new Response(null, {
          status: 405,
          headers: {
            allow: "GET, HEAD",
            "cache-control": "public, max-age=0, must-revalidate",
          },
        });
      }

      const url = new URL(request.url);

      let pathname: string;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        return notFoundResponse(url.pathname, request, method);
      }

      if (isBlockedAssetPath(pathname)) {
        return notFoundResponse(pathname, request, method);
      }

      // Root path -> index.html
      if (pathname === "/") {
        const indexFile = resolve(root, "index.html");
        return isRegularFile(indexFile)
          ? fileResponse(indexFile, "/", request, method)
          : notFoundResponse("/", request, method);
      }

      // /index and /index.html redirect to / (auto-trailing-slash htmlHandling)
      if (pathname === "/index" || pathname === "/index.html") {
        const indexFile = resolve(root, "index.html");
        if (isRegularFile(indexFile)) {
          return redirectResponse("/", url.search, rules, pathname);
        }
      }

      // /foo.html redirects to canonical same-origin /foo when foo.html exists
      if (pathname.endsWith(".html")) {
        const htmlFile = safeResolve(root, pathname);
        if (htmlFile && isRegularFile(htmlFile)) {
          const canonical = canonicalAssetPath(root, htmlFile);
          const cleanTarget = canonical === "/index.html" ? "/" : canonical.slice(0, -".html".length) || "/";
          return redirectResponse(cleanTarget, url.search, rules, pathname);
        }
      }

      // Trailing slash handling: prefer dir/index.html, else redirect to canonical /foo if foo.html exists
      if (pathname.endsWith("/")) {
        const withoutSlash = pathname.slice(0, -1);
        const dirIndex = safeResolve(root, `${withoutSlash}/index.html`);
        if (dirIndex && isRegularFile(dirIndex)) {
          return fileResponse(dirIndex, canonicalAssetPath(root, dirIndex), request, method);
        }
        const siblingHtml = safeResolve(root, `${withoutSlash}.html`);
        if (siblingHtml && isRegularFile(siblingHtml)) {
          const canonical = canonicalAssetPath(root, siblingHtml);
          const cleanTarget = canonical === "/index.html" ? "/" : canonical.slice(0, -".html".length) || "/";
          return redirectResponse(cleanTarget, url.search, rules, pathname);
        }
        return notFoundResponse(pathname, request, method);
      }

      // Exact file match
      const exactFile = safeResolve(root, pathname);
      if (exactFile && isRegularFile(exactFile)) {
        return fileResponse(exactFile, pathname, request, method);
      }

      // Extensionless HTML file (/about -> about.html, /buttons -> buttons.html)
      const htmlFile = safeResolve(root, `${pathname}.html`);
      if (htmlFile && isRegularFile(htmlFile)) {
        return fileResponse(htmlFile, pathname, request, method);
      }

      // Directory with index.html -> 307 redirect to canonical trailing slash
      const dirIndex = safeResolve(root, `${pathname}/index.html`);
      if (dirIndex && isRegularFile(dirIndex)) {
        const canonicalDir = canonicalAssetPath(root, dirIndex).slice(0, -"index.html".length);
        return redirectResponse(canonicalDir, url.search, rules, pathname);
      }

      return notFoundResponse(pathname, request, method);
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
  const method = (req.method || "GET").toUpperCase();
  if (forbiddenFetchMethods.has(method)) {
    const err = new Error(`Method ${method} not allowed`);
    err.name = "MethodNotAllowedError";
    throw err;
  }

  const forwardedHost = req.headers["x-forwarded-host"];
  const rawHost =
    (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost)?.split(",")[0]?.trim() ||
    req.headers.host ||
    "localhost";
  if (!/^[A-Za-z0-9.\-:[\]]+$/.test(rawHost)) {
    throw new TypeError("Invalid host header");
  }

  const forwardedProto = req.headers["x-forwarded-proto"];
  const rawProto =
    (Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto)?.split(",")[0]?.trim().toLowerCase() ||
    "https";
  const proto = rawProto === "http" || rawProto === "https" ? rawProto : "https";

  const reqPath = req.url || "/";
  if (!reqPath.startsWith("/")) {
    throw new TypeError("Invalid request target");
  }
  const url = new URL(`${proto}://${rawHost}${reqPath}`).toString();
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) headers.append(key, item);
    } else {
      headers.set(key, value);
    }
  }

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

export function createWolkieHttpServer(
  assetsDir = defaultAssetsDir(),
  envOverrides: Partial<Omit<WorkerEnv, "ASSETS">> = {},
): Server {
  const fetchHandler = createWolkieFetch(assetsDir, envOverrides);

  return createServer((req, res) => {
    void (async () => {
      let request: Request;
      try {
        request = incomingToRequest(req);
      } catch (error) {
        const isDisallowed = error instanceof Error && error.name === "MethodNotAllowedError";
        const status = isDisallowed ? 405 : 400;
        const headers: Record<string, string> = {
          ...securityHeaders,
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=0, must-revalidate",
        };
        if (isDisallowed) {
          headers.allow = "GET, HEAD, POST, OPTIONS";
        }
        res.writeHead(status, headers);
        res.end(isDisallowed ? "Method Not Allowed" : "Bad Request");
        return;
      }

      const response = await fetchHandler(request);
      await writeResponse(res, response);
    })().catch((error) => {
      console.error("wolkie server error:", error);
      if (!res.headersSent) {
        res.writeHead(500, {
          ...securityHeaders,
          "content-type": "text/plain; charset=utf-8",
        });
      }
      res.end("Internal Server Error");
    });
  });
}

export function startServer(assetsDir = defaultAssetsDir()): Server {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "0.0.0.0";
  const server = createWolkieHttpServer(assetsDir);

  server.listen(port, host, () => {
    console.log(`mauricekleine.com listening on http://${host}:${port} (assets: ${assetsDir})`);
  });
  return server;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  startServer();
}
