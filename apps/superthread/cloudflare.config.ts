// The Cloudflare Vite plugin builds superthread.mauricekleine.com from this config: it prerenders every page
// through src/server.ts and writes cf's build output, whose assets src/wolkie-server.ts serves on Wolkie.
import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "superthread",
    compatibilityDate: "2026-07-16",
    compatibilityFlags: ["nodejs_compat"],
    // the custom server entry sets the font and snapshot headers (src/server-behavior.ts)
    entrypoint: "./src/server.ts",
    workersDev: false,
    // custom domain only; no workers.dev duplicate
    domains: ["superthread.mauricekleine.com"],
    assets: {
      // /install serves install.html; /install.html redirects to /install
      htmlHandling: "auto-trailing-slash",
      // missing routes get the prerendered /404
      notFoundHandling: "404-page",
      // the worker sees the fonts, for their CORS rule, and the pinned snapshots, whose caching depends on whether
      // the file exists; public/_headers covers the rest
      runWorkerFirst: ["/fonts/*", "/r/v/*"],
    },
    env: { ASSETS: bindings.assets() },
  },
});
