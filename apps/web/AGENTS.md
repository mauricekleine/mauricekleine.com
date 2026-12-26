# mauricekleine.com web app

`apps/web/` is the live TanStack Start app. Read `PRODUCT.md` (product brief) and `DESIGN.md` (the site's visual design) in this folder before changing product or design. www prints on Superthread v2: `src/styles/site.css` imports `packages/superthread/dist/v2/superthread.css`, and the `@/components/superthread` alias resolves to `packages/superthread/items`, so a registry item is used in place with no copy here. Keep `site.css`'s `@source` list in step with the items www imports.

## Commands

Run from the repository root:

```sh
bun install
bun run dev
bun run build
bun run test
```

Wolkie builds and deploys the site after every merge to `main`, as the root `wolkie.toml` configures: `bun run build`, then `src/wolkie-server.ts` serves it on Node. The build runs through the Cloudflare Vite plugin, which loads `apps/web/cloudflare.config.ts` through `experimental.newConfig`, prerenders every page through the server entry `src/server.ts`, and writes cf's build output to `apps/web/.cloudflare/output/v0/`. `src/wolkie-server.ts` serves the assets from that output with the `_headers` rules and Cloudflare's static asset handling (`auto-trailing-slash` HTML, the 404 page), passes every request through `handleSiteRequest` in `src/server-behavior.ts`, and adds the security headers. `tools/test-wolkie-server.mjs` tests it. `nodejs_compat` is required by TanStack Start's Node stream and async hooks imports.

## Pages and assets

`src/routes/` defines `/`, `/about`, `/essays`, `/essays/$slug`, and `/404`. Vite prerenders all of them into `apps/web/.cloudflare/output/v0/`; essay paths come from `content/essays/*.md`. The 404 HTML is served for unknown paths. `src/routes/__root.tsx` renders the shared document, `<main>`, and browser scripts. `src/pages/` holds home, about, essays index, and 404 as JSX. `src/components.tsx` holds the shared page structures, including the framed split home opener with `@mk/plate` and the stock-first `sheet-head` opener for inner pages. `src/seo.ts` builds route heads from typed data through TanStack Router `head()`. `src/assets.ts` holds the version on the `style.css` URL, which browsers keep for a day; change it whenever the stylesheet changes.

`content/essays/<slug>.md` is the single essay source. Frontmatter contains data such as title, dates, social URLs, cover and image dimensions, and the five historical inline link targets that the public Markdown twin leaves unlinked. The body is the canonical public Markdown, byte for byte. `src/essay-markdown.tsx` renders it with React Markdown and GFM. `src/essay-content.ts` derives essay order from date and applies narrow render-only fixes for legacy Markdown syntax. The same source produces each public essay `.md` twin.

`public/` contains static files at their original URLs, including `_headers`. `tools/sync-essays.py` writes the essay Markdown twins and updates the feed, sitemap, `llms.txt`, and essays index Markdown. `public/index.md` and `public/about.md` remain static Markdown twins. `src/styles/site.css` imports the Superthread v2 theme and builds to `public/style.css` without Tailwind preflight. `public/style.css`, `public/buttons.html` and `public/buttons/` are build outputs that git ignores; root `bun run build` and `bun run dev` write them. `/superthread` and its subpaths are 301s to superthread.mauricekleine.com, with the prefix removed and queries preserved. The `@mk` registry and fleet marks are served there. `site.css` turns off Tailwind's source detection (`source(none)`) and names its sources with `@source`, so files elsewhere in the repo never change www's CSS; add an `@source` line when a page starts using classes from a new file.

## Adding an essay

From the root, run:

```sh
python3 apps/web/tools/import-x-article.py <status-url> <slug> --summary "One sentence summary." [--linkedin <pulse-url>] [--seo-title "Search title"]
python3 apps/web/tools/link-essays.py
python3 apps/web/tools/sync-essays.py
```

The home and essays index lists read the new frontmatter automatically. Essay navigation follows date order; `link-essays.py` checks and reports that order. The sync tool updates the essay lists in `public/index.md` and `public/essays.md`. Then run `bun run build` and `bun run test`.

The signup routes use the secrets `RESEND_API_KEY`, `RESEND_SEGMENT_ID`, `TURNSTILE_SECRET`, and `SUBSCRIBE_SECRET`, which `src/wolkie-server.ts` reads from the environment Wolkie provides. `src/server-behavior.ts` contains the HTTP behavior. `/mcp` uses the official TypeScript SDK v2 `McpServer` and `createMcpHandler` for 2026-07-28 and stateless 2025 clients. Wolkie redirects the bare domain and default app hostname to `www.mauricekleine.com` with a 308. Use `https://www.mauricekleine.com/mcp` for MCP clients. Keep the mk.wtf short links and buttons routes, Markdown negotiation, MCP tools, signup, alias redirects, and `_headers` semantics intact.

## mk.wtf short links

`mk.wtf` and `www.mk.wtf` serve the 302 short links in `src/links.ts`, for bios, slides and QR codes; pages and JSON-LD keep the real URLs. The one page on mk.wtf is `/buttons`, built by `apps/buttons`: mk.wtf serves it and its hashed files under `/buttons/a/` from static assets; www.mk.wtf, the site's domains and other spellings of the path redirect there. Top-level names are Maurice. A project's names prefix its own links, and every project name combines with every link name, so `f/gh` and `fluncle/github` resolve alike. Project destinations come from the manifest below; add a link as one entry in `src/links.ts` and add each resulting path to the expected table in `tools/test-worker.mjs`, which fails on any untested path.

## Projects

`src/projects.ts` is the manifest of side quests and the graveyard: names, canonical URLs, descriptions, team, project profiles, and how each live site credits Maurice. `tools/sync-projects.ts` writes `public/api/projects.json` and the side quests in `llms.txt` from it at build time (run it after editing; `bun run test` fails until you do). The pages, `src/links.ts` and the drift check import it. Hand-written copy (page JSX, `index.md`, `about.md`) keeps its own words, and `tools/test-projects.mjs` fails when a side quest link there disagrees with the manifest.

`.github/workflows/drift.yml` runs `tools/drift-check.mjs` daily and by hand. It checks each side quest's live site (reachable, canonical host, JSON-LD `@id` and visible credit where the manifest says so), every `mk.wtf` destination on a domain Maurice owns, and the profile README's side quest links, and keeps one "Drift: mauricekleine.com" issue open while anything disagrees.
