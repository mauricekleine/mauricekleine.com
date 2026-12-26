# superthread

The design system for Maurice's fleet, as a shadcn registry. This package holds two versions side by side:

- **v1, frozen.** The theme at `dist/superthread.css`, for installs that still carry it. Nothing regenerates it.
- **v2.** Tokens generated from the master world, and the versioned `@mk` registry of Base UI and plain HTML items built on them.

## Install v2

The registry is served at `https://superthread.mauricekleine.com/r/`. In a TanStack Start app on Tailwind 4, set up `@mk` with init, then add what you need:

```sh
bunx --bun shadcn@latest init https://superthread.mauricekleine.com/r/init.json --base base -y
bunx --bun shadcn@latest add @mk/tokens @mk/button
```

The init line is the form `upstream/cli/init-form.json` records: the clean room ran it in an existing app and it passed. Init writes the base-nova style and `"@mk": "https://superthread.mauricekleine.com/r/{name}.json"` into `components.json`, and installs `@mk/utils`, `@mk/tokens` and `@mk/button`. Every `bunx --bun shadcn@latest add @mk/<item>` after that resolves through the mapping, nested `@mk` dependencies included. The clean room gates on the package's pinned CLI (4.22.1) and tries `shadcn@latest` without gating.

Items install under the app's components directory, in `superthread/` (`ui/`, `lib/`, `hooks/`, `styles/`, `blocks/`). `shadcn apply` and `init --reinstall` reset `components/ui/`, not this directory, so a reset leaves the branded files alone.

### the css entry

`@mk/tokens` adds three lines to the app's CSS entry, after its `@import "tailwindcss";`:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "./components/superthread/styles/superthread.css";
```

The last line is relative to the Start layout, where `src/styles.css` sits beside `src/components/`. In any other layout, change it to the path from your CSS entry to the installed file. In a Next.js app with `app/globals.css` and `components/` at the root:

```css
@import "../components/superthread/styles/superthread.css";
```

Only the Start layout is tested. For a surface without Tailwind, `@mk/tokens-plain` installs `styles/superthread-plain.css` (the same variables, font faces and texture rules as plain CSS) and `lib/tokens.ts`, the values as a typed module.

### plain documents

Fetch `/r/v/<version>/doc.json` and its `tokens-plain.json` dependency from the same version. Read each file's bytes from `files[].content` by its `target`. A plain page inlines these in order:

1. In `<head>`, run `doc/mode.js` in a classic `<script>` before the page paints. It starts from `prefers-color-scheme` and sets `.dark` on `<html>`.
2. Inline `styles/superthread-plain.css` from `tokens-plain`, then `styles/doc.css`. Put any template CSS after both.
3. In `<body>`, assemble the HTML from `doc/sections/`: start working sheets with `sheet-head` and `section-head`; start briefs, reports and features with `opener` and rare `chapter` breaks. Add `notes-toggle.html` on drafts for inline highlights and Markdown export.
4. At the end of `<body>`, inline `doc/plate.js` (mounts `[data-plate]` and `[data-plate-src]` 4 px orthogonal `0°/90°` woven halftone plates with light breath) and `doc/notes.js` (mounts inline highlight notes when `[data-doc-notes]` is present). Inline `doc/weave.js` only if a legacy weave section is used.

The scripts run in an opaque-origin sandbox with inline scripts enabled. The mode control keeps its choice on the page. See [the document specimens](https://superthread.mauricekleine.com/compositions/doc) for the partials and [the document spec](DESIGN.md#documents) for when to use them.

### react documents

```sh
bunx --bun shadcn@latest add @mk/doc-react
```

Import the sections from `@/components/superthread/ui/doc-react`. Link `styles/superthread-plain.css` then
`styles/doc.css` in the document route's head. Both come from the item's dependencies. The document stylesheet
styles the whole page, so keep its link with the document route. Run `themeScript` from `lib/theme` before the
page paints. The React sections mount their own weaves and use the fleet theme store for the mode button.

Put the full-bleed opener, bands and footer outside `.frame`. Wrap the reading column in `<main className="frame">`.
The hero is live by default. Pass `still` when another field moves, and `modeToggle={false}` when the page already
has a mode control. Each [document specimen](https://superthread.mauricekleine.com/compositions/doc) pairs the JSX
with the matching HTML.

### modes, fonts and marks

- `:root` and `.light` are light; `.dark` on an ancestor is dark. A `.light` inside a dark page renders light again, so specimens can sit side by side.
- Raised layers (dialog, select list, toast) portal to the end of `<body>` and take the document's mode, so put `.dark` on `<html>`.
- The tokens load their nine faces from `https://superthread.mauricekleine.com/fonts/`. Unbounded and Fragment Mono (OFL) load on any origin; Supreme and Erode (ITF) load only on `*.mauricekleine.com`, `mk.wtf` and localhost, and other origins fall back to system fonts for them. `fonts.ts` is the face manifest and holds each face's rule.
- `@mk/theme` holds the one light and dark choice: `themeScript` runs first in `<head>` before anything paints, and the fleet rail's mode cell sets it. The choice lives in the `mk-theme` cookie on `mauricekleine.com`, so every ship shares it, and follows the system until someone picks.
- The fleet rail links each ship to its `url` from `marks/fleet.json`, which `lib/fleet.ts` carries, and the home mark to `https://superthread.mauricekleine.com`. Pass `hrefs` to override any of them: `"/"` for your own ship, `null` for a cell with no link. A ship with no url is a disabled cell. A ship with `"rail": false` in the manifest (soliton) stays in `fleet` with its marks and gets no cell. Pass `markBase` if the marks live somewhere other than `https://superthread.mauricekleine.com/marks`.

### pinning a version

Map `@mk` to a snapshot instead of the latest build:

```json
{ "registries": { "@mk": "https://superthread.mauricekleine.com/r/v/2.0.0/{name}.json" } }
```

Nested dependencies resolve through the same mapping, so every item comes from that version. `/r/versions.json` lists the versions that have a snapshot.

### workspace imports

www and the share Worker print on v2 from this package. Apps in this repo can import the package directly: `@mauricekleine/superthread/v2/theme.css`, `/v2/plain.css`, `/v2/tokens`, `/v2/tokens.json`, `/fleet` and `/fonts`. `/theme.css` is v1.

`AppShellNav` is the page's banner by default. When embedding a shell inside another landmark, pass `role="group"` to `AppShellNav`. If that layout already owns main, also pass `render={<div />}` to `AppShellGround`, or `render={<main />}` to `AppShellPanel` when the panel is the page's main. The ship's navigation keeps its accessible name. Pass `foot` to `AppShellNav`, even as `null`, to run the column to full height with a slot at its bottom, and put `QuickAddNav` among its items for the quiet add above that slot. A line in the slot goes to `AppShellPageFoot` too, last in `AppShellGround`, which prints it under the panel at 900 px and below, where the slot yields.

## What v2 holds

| tier  | items                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| style | `init`, `tokens`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| lib   | `tokens-plain`, `doc`, `doc-react`, `utils`, `fleet`, `theme`, `time-words`, `use-minute`, `hotkey`                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| brand | `glyphs`; controls `button`, `button-group`, `toggle`, `toggle-group`, `badge`, `kbd`, `checkbox`, `radio-group`, `switch`, `slider`; fields `input`, `input-group`, `textarea`, `field`, `select`, `native-select`; layers `dialog`, `alert-dialog`, `dropdown-menu`, `combobox`, `command`, `toast`, `sonner`; structure `plate`, `field-art`, `paper`, `fit-title`, `inline-answers`, `onward`, `source-line`, `source-mark`, `weave`, `tabs`, `accordion`, `breadcrumb`, `table`, `progress`, `skeleton`, `resizable`, `sidebar`, `fleet-rail` |
| pass  | `card`, `collapsible`, `label`, `separator`, `sheet`, `tooltip`, `use-mobile`: base-nova's items on the superthread tokens                                                                                                                                                                                                                                                                                                                                                                                                                         |
| block | `app-shell`, `page-header`, `section-header`, `collection-toolbar`, `list-rows`, `jump-line`, `item-cards`, `data-table`, `states`, `facts`, `form-section`, `quick-add`, `letter`, `send-bar`, `job-sheet`, `day-line`, `month-grid`, `reader`, `notice`, `search-palette`: the compositions the fleet's apps repeat, built from the items above. Each installs at `components/superthread/blocks/<name>.tsx`, and its meta's `serves` names the apps it serves                                                                                   |

The tokens carry shadcn's colour roles plus the deep ground (the sidebar roles, `--ground`), status roles, code, control states and the ship spots; four lifts (`shadow-slip`, `-leaf`, `-sheet`, `-lifted`); the type steps as `type-<step>` utilities, from `type-meta` to `type-display`; three durations and one ease (`--ease-brand`); square corners; and the texture utilities. Two names differ from shadcn's habits: `--destructive` is the key ink, not red, and a status role's `-foreground` (`--success-foreground`) is the word ink, not a colour to print on `--success`.

Brand items keep shadcn's Base UI API (exports, props, `data-slot`, variants) and add `data-mk="<item>"` on the root. Their rules, which the item tests enforce:

- Every field (`input`, `textarea`, `input-group`, the `select` trigger) has one focus state: its box draws a 2 px edge inside itself in `--fx`, the house ink or the error ink when invalid. A text control inside a box draws no outline; a button inside a box keeps its own ring.
- No `outline-none` or `outline-hidden`: in Tailwind 4 both remove the focus ring. No `dark:` classes: the tokens carry the mode.
- At most one screened detail per component, from the master world's list: `texture-contact` (select list, dialog, toast, light mode only), `texture-mixed` (checkbox), `texture-tabhover` (tabs), `texture-rowedge` (table), `texture-disabled` (button and fields) and `texture-skeleton`. `texture-ramp` (the progress edge) and `texture-line-<ship>` (charts) are places, not details.

### weave

Install `bunx --bun shadcn@latest add @mk/weave` beside the v2 tokens. The React `Weave` takes a `spec` line and a height set in CSS. In a [plain document](#plain-documents), the script from `@mk/doc` mounts the same renderer on each sized `[data-weave]` host.

For still plates or video, use `prepareWeave(parseWeave(spec), width, height)` with dimensions in two-CSS-pixel geometry cells, and `paintWeave(field, inks, rgba, { time })` with seconds for live video. Pass a reusable `prepareDots` raster and size `rgba` to four bytes per device pixel. Existing callers that omit the raster print into a geometry-cell buffer. Supply the solid, screen and thread as RGB triples and set `dark` to match the token mode. Omit time for a still with transparent stock.

### field art

Install `bunx --bun shadcn@latest add @mk/field-art` beside the v2 tokens. Import `FieldArt` from `ui/field-art`. Set its CSS size and pass a `spec` line. Pass a stable `mask` callback for a custom edge. Use a module-level function or `useCallback` so the canvas keeps playing through renders. Changing the callback rebuilds the field. Set `playing` for the one live field on the page.

On a plain page, inline `doc/field-art.js` from the field item after the sized, positioned, overflow-hidden hosts. Set `data-field-art` to the spec and add `data-field-art-play` to the host that moves. Open cells take the scope’s stock.

Use [superthread-visuals](../../skills/superthread-visuals/SKILL.md) to draw concept art for figures and openers and render stills and loops.

## The site

superthread.mauricekleine.com is v2's home. Its build renders every item from the files the registry serves, the same bytes an app installs (development renders the sources in `items/`):

- the overview, then the foundations: colour, type, space, motion, marks and texture
- `/icons`: every current mark in light and dark, with SVG, exact pixel PNGs, per-mark zips and a whole-set zip
- a page for every item and every composition, with its install line; a composition's page names the apps it serves
- `/mock/board`, `/mock/reading` and `/mock/orbit`: a task board, a reading page and an agents dashboard, built only from the items and compositions
- `/install`: init, adding an item, the css entry, pinning a version, and every item

It serves the `@mk` registry beside the pages. Init maps `@mk` to `https://superthread.mauricekleine.com/r/{name}.json`, so after the init line in [Install v2](#install-v2), `bunx --bun shadcn@latest add @mk/<item>` installs any item.

- `/r/<name>.json`, `/r/registry.json` and `/r/init.json`: the latest version
- `/r/v/<version>/<name>.json`: the snapshot committed in `versions/<version>/r/`, which never changes once it is on main; `/r/versions.json` lists the versions
- `/fonts/`, `/marks/` and `/texture/`: the faces the tokens load, the ship marks the fleet rail loads by default (plus PNGs and zips generated by the site build), and the plates the site prints

fleet apps pin `@mk` to `https://superthread.mauricekleine.com/r/v/<version>/{name}.json`. their fleet rails load marks from `https://superthread.mauricekleine.com/marks` by default.

`apps/superthread/` holds the site. From the repo root, `bun run dev:superthread` serves it on port 3001, and `bun run build:superthread` builds it with the registry; Wolkie deploys it after every merge to `main`. `apps/superthread/AGENTS.md` has the rest.

## Where things live

| path                                                                                                  | what                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens/master.json`                                                                                  | the master world's `tokens.json`, with the vendor's added keys (`desc`, from `build_reach.py`) after its last key. Never hand-edited        |
| `tokens/{details,glyphs,check}.json`, `tokens/master.source.json`                                     | data dumped from the world, and the sha256 of every file it came from                                                                       |
| `tokens/roles.ts`, `tokens/scale.ts`, `tokens/base.css`, `tokens/texture.css`, `tokens/utilities.css` | the role map, the type and motion scale, the base layer, the texture utilities and the other utilities, by hand                             |
| `fonts.ts`                                                                                            | the face manifest                                                                                                                           |
| `scripts/texture/master/`                                                                             | the world's own Python modules, vendored by name and unchanged                                                                              |
| `scripts/texture/build.py`                                                                            | tiles, plates and pixel checks. Bun supplies the dot thresholds for plates.                                                                 |
| `texture/`                                                                                            | `tiles.json` (generated), `plates.json` (the plate spec), `plates.sha256` (pixel hashes) and `places.json` (the places' caption keys)       |
| `dist/v2/`                                                                                            | the generated CSS and `tokens.json`                                                                                                         |
| `items/`                                                                                              | item sources, at the paths they install to. `catalog.ts` lists the items. `lib/tokens.ts`, `lib/fleet.ts` and `ui/glyphs.tsx` are generated |
| `upstream/`                                                                                           | base-nova as fetched, with its manifest; the recorded CLI mirror (`cli/`); the pinned Start template; shadcn's licence                      |
| `versions/<version>/r/`                                                                               | committed snapshots                                                                                                                         |
| `test/clean-room/`                                                                                    | the clean room, its fixture app and the pages that render the app items                                                                     |

## Scripts

Run them from the repo root as `bun run --cwd packages/superthread <script>`.

| script          | what it does                                                                                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build`         | generates `dist/v2/`, `items/lib/tokens.ts`, `items/lib/fleet.ts` and `items/ui/glyphs.tsx`                                                                    |
| `doc-notes`     | bundles the inline highlight, notes and Markdown export layer into `items/doc/notes.js` for plain HTML                                                         |
| `doc-plate`     | bundles the 4 px orthogonal `0°/90°` woven halftone plate renderer into `items/doc/plate.js` for plain HTML                                                    |
| `doc-weave`     | bundles the shared weave renderer into `items/doc/weave.js` for plain HTML                                                                                     |
| `field-bundles` | bundles the field into `items/doc/field-art.js` for plain HTML and `skills/superthread-visuals/scripts/field.js` for stills and loops                          |
| `check`         | fails when a generated file, including the document and skill scripts, or `texture/tiles.json` is stale                                                        |
| `texture`       | rebuilds `texture/tiles.json`                                                                                                                                  |
| `registry`      | builds the latest registry into `out/r/`. `--out <dir>` moves it; `--base-url <url>` (or `SUPERTHREAD_BASE_URL`) sets the `@mk` URL init writes                |
| `snapshot`      | writes `versions/<version>/r/` at the production base                                                                                                          |
| `upstream`      | `fetch`, `regen [--check]`, `print <name>` and `diff`: the base-nova mirror, the pass items and the brand seeds                                                |
| `vendor`        | `vendor <path to the master world> [--check]`: vendors the world. The path is required                                                                         |
| `clean-room`    | the clean room; `bun run test:clean-room` at the root runs the same                                                                                            |
| `test`          | `bun test && bun --check`                                                                                                                                      |
| `marks`         | `new <id> [--target soliton\|cloudflare] [--url URL\|none]` allocates a star mark; `check` verifies the fleet; `sheet [--out FILE]` renders a standalone sheet |
| `lint`          | `designmd lint DESIGN.md` with the pinned local copy                                                                                                           |

At the root, `bun run test` runs this package's tests with those of the web, share and superthread apps.

The tests run in happy-dom, which `test/dom.ts` registers before any test file loads. A failed `expect` prints a DOM node as its markup, cut at 500 characters, and `toEqual`, `toMatchObject`, `toHaveBeenCalledWith` and the other diffing matchers refuse a value that reaches the DOM, since their diff walks the whole document: compare a node's text or attributes, or use `toBe`.

After editing an input, regenerate in this order: `texture`, `build`, then `upstream regen`. When `texture/plates.json` changes, also rewrite the pixel hashes from this directory: `python3 -I scripts/texture/build.py plates --out "$TMPDIR/plates" --write-hashes texture/plates.sha256`. Builds copy committed outputs and never run Python; `check`, `texture` and the tests run `python3 -I`. The plate builder queries the shared dot screen through Bun.

When the master world moves, run `vendor` against it, then regenerate. The tests fail on any world key the role map does not name, any detail no item claims, and any world contrast check the contrast test has not ported.

## The clean room

`bun run test:clean-room` builds the registry, serves it on 127.0.0.1 next to a recorded mirror of the CLI's own upstream requests, and drives the package's pinned shadcn against a copy of a pinned TanStack Start app:

1. add `@mk/tokens @mk/button` and build: the files, the `@import` lines, the stamps, `data-mk` in the prerendered page and the v2 tokens in the CSS
2. `search @mk` lists every item
3. the same add again changes no file, by a byte comparison of the whole app, and `add --diff` on the one-file `button` reports nothing, then a real change. `--diff` alone proves nothing for a bigger item: it prints at most five of the files an add resolves, dependencies first, and exits 0 whether or not a file differs. The proof that an app matches the registry is a real `add <items> --overwrite --yes` in a copy, then `diff -r` against the app
4. add every item and build a page that renders each brand item in light and dark
5. `apply nova` and `init --reinstall --preset nova` leave every installed file unchanged
6. init on a fresh app, in the recorded form
7. a pinned version installs the same button files and builds a route with all 24 sections after a standalone add of `@mk/doc-react`
8. every upstream request came from the mirror, and none missed

The report lands in `test/clean-room/.out/report.json`. Flags: `--record` re-records the mirror and the init form (network; rerun when the CLI pin or the init form moves, or a run misses on `/upstream`), `--keep <name>` keeps the app with every item installed, `--overlay <file...>` builds from `HEAD` plus only the named files, `--registry <url>` installs from a running site, `--cli latest` runs `shadcn@latest`, and `--refresh-lock` refreshes the fixture's lock when web's pins move.

To look at a kept app in a browser, run `bun test/clean-room/serve.ts <name>` from this directory. It serves the app on a free port on 127.0.0.1 in its own process group and writes the group and port to `test/clean-room/.out/`; `bun test/clean-room/serve.ts <name> --stop` stops that group. Run it directly, not through hyperspeed-run, which stops what its command started when the command exits.

This package pins its own shadcn (4.22.1) for the registry build, the mirror and the clean room. The root pins shadcn as well, because www imports the root copy's `shadcn/tailwind.css`. While the two pins match, Bun installs one copy at the root, so the scripts find the pinned CLI by module resolution rather than a fixed `node_modules` path.

## Versions and stamps

- **Version.** `package.json` `version` is the one source for every item, `2.17.2`. A fix to a served item ships as the next patch, including a fix that touches only an item's look or a token, such as a role a new ship needs. A new item or variant ships as the next minor, and so does a change to how the fleet prints, in an item's look or in a token, because every ship has to look at it. A changed API is the next major. The `2.0.0-next.N` snapshots stay published for the apps that pinned them.
- **Stamps.** Every installed file names its item and version. In TS and TSX, `// @mk/<item> <version>` sits on the line after the last import, or as the last line in a file with no imports, because the CLI strips a leading comment. Plain JS uses the last line. CSS and HTML use line 1, with `/* @mk/<item> <version> */` and `<!-- @mk/<item> <version> -->` respectively.
- **Meta.** Each built item JSON carries `meta: { version, sha256, tier, upstream }`: the hash of its targets and contents, its tier, and the base-nova item and CLI it was seeded from. A block's meta adds `serves`, the apps it serves. Meta stays in the registry and never reaches an installed file.
- **Paths.** Latest: `/r/<name>.json` and `/r/registry.json`. Pinned: `/r/v/<version>/<name>.json` and `/r/v/<version>/registry.json`. Index: `/r/versions.json`, `{ latest, versions }`.
- **Snapshots.** `versions/<version>/r/` holds that version's item JSONs and `registry.json`, with a `SHA256SUMS` beside them. A snapshot's `init.json` maps `@mk` to its own version. Once a snapshot is on main it never changes: CI fails a pull request that modifies or deletes one, and `registry.test.ts` fails when the current version's snapshot differs from a fresh build.

### cutting a version

Any change to a served item after its version reaches main ships as the next version.

1. After editing `base.css`, `roles.ts`, `texture.css`, `utilities.css`, `scale.ts` or `icons.json`, run `texture`, `build`, then `upstream regen`.
2. Set `version` in `package.json` to the next patch, minor or major.
3. `git fetch origin`, then `bun run --cwd packages/superthread snapshot`. It refuses a version that origin/main already holds.
4. Add the version to `PUBLISHED_VERSIONS` in `apps/superthread/tools/check-build.mjs`, and move the version in this file and in `skills/superthread-design/references/registry.md`.
5. Run `bun run --cwd packages/superthread check`, `bun run test`, `bun run test:clean-room` and `bun run build:superthread`. The clean room's pinned step now installs from the new snapshot.
6. Commit the snapshot as the pull request's last commit. If an item changes again before the merge, retake it: the script replaces a snapshot that is not on main yet.

## frozen v1 CSS

`dist/superthread.css` serves installs that have not moved to v2, whose fonts www keeps at `/fonts/`. `test/v1-frozen.test.ts` pins its sha256. v2 builds leave it unchanged.
