---
name: superthread-design
description: Superthread, the design system for Maurice's fleet (orbit, quanta, trisys, constellation, artifacts, soliton, mauricekleine.com and every new surface), served as the @mk shadcn registry. Use when designing, building, restyling or critiquing UI for a fleet surface; installing or updating @mk items in an app; drawing a mark or icon for a ship; choosing colours, fonts, texture or motion for anything Maurice-branded; or bootstrapping a new surface. Pairs with impeccable (method) and mk-copywriting (words); this skill owns the brand facts. Not for fluncle or nonobench (own brands) or client work.
---

# superthread-design

Superthread is the design system Maurice's fleet shares. v2 is `@mk`, a shadcn registry of Base UI items on one set of tokens, served with its reference site at https://superthread.mauricekleine.com. The site renders every item from its source, in light and dark, beside the foundations and three mock app pages. When this skill and `packages/superthread/` disagree, the source in `packages/superthread/` wins and this skill needs a fix.

The sources, in the mauricekleine.com repo:

- `packages/superthread/tokens/master.json`: every value, vendored from the master world and never hand-edited.
- `packages/superthread/DESIGN.md`: the values and rules as a design doc.
- `packages/superthread/PRODUCT.md`: who superthread serves and its register.
- `packages/superthread/README.md`: install, pinning, scripts and versions.
- `packages/superthread/items/`: the item sources. `apps/superthread/` is the site.

Inside an app, the installed `components/superthread/styles/superthread.css` holds the values that app runs on.

## Division of work

- **impeccable** owns the method: shaping, critique, audit, hierarchy and polish. Load it for any serious UI work. When it proposes a value, a face or an effect, hold the proposal to this skill: the brand facts here win.
- **mk-copywriting** owns every word a person reads. Copy and chrome use natural sentence case, plain and understated, with uppercase `Fragment Mono` metadata kickers where appropriate, optional lowercase for the `superthread` wordmark, and no em dashes.
- **This skill** owns the values, the rules, the items and the marks.

## The system

The thesis is flat where you read, screened where you look. Each rule below follows from it; details and exact values live in the linked references.

- **Two inks.** Key `#16181d` on white stock `#ffffff`; dark mode prints white on key. Every neutral is a linear-light tint of the first ink. Detail: [colour](references/colour.md).
- **One house ink.** Plum (`#aa337a`, dark `#c074a1`): one fill per viewport, on paper only, in the deep value. As ink it prints only in the focus signal (which does not count against the fill), the rail's corner mark and home cell, the plates, the code accent and a ship's mark. A ship never sets a control colour; outward actions print `key`. Detail: [colour](references/colour.md#the-house-ink).
- **A current item is neutral.** Nav items print the word, a 1 px edge and an 8 px square in `selected` with no fill; the rail's current cell adds an 8 px plum corner mark. Detail: [colour](references/colour.md#the-house-ink).
- **Five statuses.** Done, running, waiting, failed and queued, at badge scale only, each with its glyph and word. Failed is the one solid badge; destructive prints in key ink (or outline off paper) with the trash glyph and word. Detail: [colour](references/colour.md#statuses).
- **Ship spots and third-party marks.** A ship's bright spot prints only in its mark and chart series; third-party marks print in one ink through `@mk/source-mark`, with drawings kept in the ship. Detail: [colour](references/colour.md#ship-spots) and [marks](references/marks.md).
- **Four faces, one job each.** Unbounded for display, Supreme for interface, Erode for reading, Fragment Mono for IDs, times, tabular figures, code and uppercase metadata kickers. Everything else uses natural sentence case (optional lowercase for the `superthread` wordmark). Detail: [type and layout](references/type-and-layout.md#faces).
- **Square and ruled.** Radius 0, 1 px edges, and horizontal rules reaching both window edges. Detail: [type and layout](references/type-and-layout.md#shape).
- **Focus.** Controls take a 2 px plum ring at 2 px offset (flush to the sides of a running-text link); fields draw a 2 px inner edge. Every focusable element shows one of the two. Detail: [type and layout](references/type-and-layout.md#focus).
- **Documents.** Build reports, briefs and drafts with `@mk/doc` (plain HTML) or `@mk/doc-react` (React), picking the opener archetype and layout rules from [the document setup](references/registry.md#documents) and [the document specimens](https://superthread.mauricekleine.com/compositions/doc).
- **Screens.** Screened fields print beside words, numbers, data and code, never behind them. Use bespoke woven artwork (`superthread-visuals`) for editorial covers and `@mk/plate` (4 px orthogonal `0°/90°` woven halftone) for live openers, chapter strips and video; keep everything else flat except at most one 1 px Bayer detail per component. Detail: [texture](references/texture.md).
- **Motion.** Three durations (120, 180 and 240 ms) share `--ease-brand`; reduced motion sets every duration to zero. Detail: [type and layout](references/type-and-layout.md#motion).
- **Two surfaces.** Docs and public pages print on stock. A ship surface prints on the deep ground: the fleet rail and ship nav flat on it, the working panel raised on it. Detail: [colour](references/colour.md#the-deep-ground).
- **One paper.** `@mk/paper` is the one white block on a page, for the thing the page is there for. It stays white in every theme: flat on a dark panel, on the slip rake and contact edge on a light one. A paper that hangs into the panel's margins (`job-sheet`, `ReaderPaper`) also draws a 1 px `border` edge on a light page.
- **Ship rules.** Every ship holds shared rules for rows, timelines and numbers ([data display](references/data-display.md)), links, reading pages and phone frames ([type and layout](references/type-and-layout.md)), and click stability, dropdowns, bare keys, reads and UI copy ([interaction craft](references/interaction-craft.md)).

## Build or restyle a fleet surface

1. **Install.** In a TanStack Start app on Tailwind 4, run:

   ```sh
   bunx --bun shadcn@latest init https://superthread.mauricekleine.com/r/init.json --base base -y
   bunx --bun shadcn@latest add @mk/tokens @mk/button
   ```

   Done when `components.json` maps `@mk` and the CSS entry imports `superthread.css` after Tailwind. Other layouts, version pins and plain CSS: [registry](references/registry.md#install).

2. **Set the mode on `<html>`.** Render `themeScript` from `@mk/theme` first in `<head>` so `.dark` sets before paint and portaled layers inherit it. `FleetRail`'s mode cell owns the shared fleet choice; a ship adds no toggle of its own. Detail: [modes](references/registry.md#modes).
3. **Compose from items.** Run `bunx --bun shadcn@latest add @mk/<item>` and reach for the matching block (`@mk/app-shell`, `@mk/list-rows`, `@mk/states` and the rest in [registry](references/registry.md#items)) before hand-composing. Style app code with token roles (`bg-primary`, `text-muted-foreground`, `border-border`) and utilities (`type-<step>`, `shadow-<lift>`, `texture-<detail>`): no hex values and no `dark:` classes. Build missing components on Base UI from the tokens and propose them for the registry.
4. **Frame a ship.** Wrap the app in `FleetRail` with `current`, `hrefs` (only overrides, such as `"/"` for the app's own ship) and `sidebar`, with the working panel beside it on the deep ground. The rail brings the skip link (`#main` on `AppShellGround`), and the tokens' base layer sets `html` ground, scrollbar, scroll padding, caret and tap highlight. Detail: [the fleet rail](references/registry.md#the-fleet-rail).
5. **Fix items at the source.** Never restyle an installed item from outside (no `[data-slot]` rule, no look class at a call site; layout margins, widths and grid placement stay composition). Change broken items in `packages/superthread/items/`, release a new version and take it with `mk apps sync <app> --pr` or `add @mk/<item> --overwrite --yes`. Detail and verification diff: [updating an installed item](references/registry.md#updating-an-installed-item).
6. **Check.** Visually inspect rendered screenshots against the matching pages on the site, in light and dark, at `1440 x 900` desktop and `390 x 844` mobile, then run impeccable's critique and polish. Static CSS checks miss heading scale collisions, narrow 43 ch prose squeezes, duplicate opener metadata, dark-mode halation and 390 px table or stat overflows, so always read the real pixels. Done when a viewport holds at most one plum fill on paper, every other control prints in foreground or key, every state shows its glyph and its word, every focusable element shows its ring or edge, zero horizontal overflow exists at 390 px, and every screen sits beside words rather than behind them.

## Words for things

- **fleet**: every surface Maurice ships under his own name. **ship**: one app in it, with a mark and a spot.
- **fleet rail**: the column of ship marks down the left of a ship surface; a 48 px bar at 900 px and below.
- **selected**: the role a current item in a nav prints in; `foreground` on paper, the words beside it on the frame and the ground.
- **key**, **stock**: the first ink and the paper it prints on. **wedge**: the eleven tint steps from one to the other.
- **house ink**: plum, the one chromatic ink a control takes. **spot**: a ship's own bright colour.
- **paper**: the light stock, in `on paper` and `off paper`. **a paper**, or `@mk/paper`: the item, the one white block on a page. Only the second counts as one per page.
- **off paper**: inside a dark scope, which is every surface of a dark page and the frame on any page.
- **key block**: a block that holds an action leaving the app. It sets `--ring` to `--first`.
- **deep ground**: the dark field a ship surface prints on, in both modes.
- **screen**: a 1-bit pattern standing in for a tint. **plate**: one ink's 1-bit image. **crop marks**: the corner ticks around a screened field.

## v1 surfaces

v1 is frozen. A surface that imports `packages/superthread/dist/superthread.css` is on v1 and keeps it until its own migration change, which moves the whole surface to v2 at once. Until then, work on a v1 surface stays in v1's values. A new surface starts on v2.

## References

- [colour](references/colour.md): the wedge, roles, house ink and outward actions, statuses, ship spots, deep ground and code patch. Read before choosing or checking any colour.
- [type and layout](references/type-and-layout.md): faces, type steps, links, reading pages, spacing, phone frames, shape, focus, elevation and motion.
- [texture](references/texture.md): screened fields, bespoke woven artwork, `@mk/plate`, component details, Bayer levels, line screens, crop marks and motion rules.
- [marks](references/marks.md): mark anatomy, home mark, files and URLs, pixel icons, third-party marks and adding a ship.
- [registry](references/registry.md): items and tiers, install, CSS entry, document archetypes and layout rules, modes, fonts and origins, fleet rail, pinning, updating and changing items.
- [interaction craft](references/interaction-craft.md): overlays, gestures, hover feedback, continuous updates, ship behaviour (clicks, dropdowns, bare keys, reads) and UI words (confirms, schedules, cues, aria labels).
- [data display](references/data-display.md): tabular figures, rows and logs, timelines, numbers, zero/missing comparisons and chart legends.
