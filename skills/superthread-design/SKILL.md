---
name: superthread-design
description: Superthread, the design system for Maurice's fleet (orbit, quanta, trisys, constellation, artifacts, soliton, mauricekleine.com and every new surface), served as the @mk shadcn registry. Use when designing, building, restyling or critiquing UI for a fleet surface; installing or updating @mk items in an app; drawing a mark or icon for a ship; choosing colours, fonts, texture or motion for anything Maurice-branded; or bootstrapping a new surface. Pairs with impeccable (method) and mk-copywriting (words); this skill owns the brand facts. Not for fluncle or nonobench (own brands) or client work.
---

# superthread-design

Superthread is the design system Maurice's fleet shares. v2 is `@mk`, a shadcn registry of Base UI items on one set of tokens, served with its reference site at https://superthread.mauricekleine.com. The site renders every item from its source, in light and dark, beside the foundations and three mock app pages. When this skill and the site disagree, the site is right and this skill needs a fix.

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

The thesis is flat where you read, screened where you look. Each rule below follows from it.

- **Two inks.** Key `#16181d` on white stock `#ffffff`; dark mode prints white on key. Every neutral is a tint of the first ink, mixed in linear light. Detail: [colour](references/colour.md).
- **One house ink.** Plum (`#aa337a`, dark `#c074a1`): one fill per viewport, on paper only, in the deep value. As ink it prints only in the focus signal, the rail's corner mark and home cell, the plates, the code accent and a ship's mark. The focus signal is the ring, a field's focus edge and its caret, and it doesn't count against the fill. A ship never sets a control colour.
- **A current item is neutral.** In a nav, wherever it is drawn, it prints the word, a 1 px edge and an 8 px square in the `selected` role, with no fill. The rail's current cell is neutral too, with its 8 px plum corner mark.
- **Five statuses**, at badge scale only, each with its glyph and its word: done, running, waiting, failed, queued. Failed is the one solid badge. Destructive is the key ink, or the outline off paper, with the trash glyph and the word.
- **Ship spots.** A ship's bright spot lives in its mark (so its rail cell and fleet row) and in its chart series. A large area of spot or status colour breaks the system. Detail: [marks](references/marks.md).
- **Third-party marks.** A mark that belongs to someone else prints in one ink through `@mk/source-mark`, never in its owner's colours and never a spot. A ship prints a real mark only where it names one, and the drawings stay in the ship. Detail: [marks](references/marks.md).
- **Four faces, one job each.** Unbounded for display, Supreme for the interface, Erode for reading, Fragment Mono for IDs, times, figures that hold a column, code and uppercase metadata kickers. Everything else uses natural sentence case (optional lowercase for the `superthread` wordmark). Detail: [type and layout](references/type-and-layout.md).
- **Square and ruled.** Radius 0, 1 px edges, and horizontal rules that reach both edges of the window.
- **Focus.** A control takes a 2 px plum ring at a 2 px offset, flush to the sides of a link in running text so it clears the words beside it. A field's box draws a 2 px edge inside itself. Every focusable element shows one of the two.
- **Documents.** Use `@mk/doc` in plain HTML (or `@mk/doc-react` in React, where `DocOpener` renders the default right-plate `.opener` and `DocSheetHead` renders `.sheet-head`) for reports, briefs and drafts, choosing a distinct opener archetype that fits the piece so artifacts look like one family without cloning one cover:
  - **Working sheet (`.sheet-head`):** RFCs, audits, dossiers, specs and fast notes open flat on stock with no redundant eyebrow above H1, one consolidated `.meta` row, ruled `section-head` dividers and zero decorative plates.
  - **Dark or light poster cover (`.opener-poster`, optionally `.island.dark`, plain HTML markup):** manifestos, essays and flagship pieces lead with `.opener-poster-media > img.opener-art` over `.opener-poster-copy` and `.opener-index`.
  - **Framed split (`.opener` for right-plate, `.opener.opener-flip` for left-art in plain HTML):** reports, roadmaps and narrative briefs pair flat typography beside bespoke woven artwork (`.opener-plate > img.opener-art`) or a subject-specific visual.
  - **Banner broadsheet (`.opener-banner`, plain HTML markup):** build checks, comparisons and executive briefs open with `.opener-banner-media > img.opener-art`, `.opener-banner-copy`, and an immediate `.opener-stats > .stats` KPI verdict row inside the first viewport.
  Divide major acts sparingly (at most 2 to 4) with stock-first `chapter` breaks (40 px plum accent bar under the title, optional `grid`/`planes` strip with `cutout=0`). Avoid repeating project/date across topbar, kicker and meta strip, and never echo `.opener-index` section counts in a `.stats` row right below it (reserve `.stats` for an orthogonal executive verdict). Activate the Swiss left reference rail (`--gut`) for numbered sections rather than stacking uppercase kickers above every heading; use the 3-tier monochrome chip scale (`.chip-strong`, `.chip`, `.chip-quiet`) to show urgency without spending plum; make `.claim-src` real clickable links; and keep internal tooling or process notes out of visible footers. Add `notes-toggle` and `doc/notes.js` on drafts for inline text highlighting and Markdown note export. The [document specimens](https://superthread.mauricekleine.com/compositions/doc) pair JSX with HTML. Follow [the document setup](references/registry.md#documents) for the page's styles and mode.
- **Screens.** A screened field prints beside words, numbers, data and code, never behind them. For document covers and editorial openers, generate bespoke surrealist-cosmic subject artwork in a curated 4-ink mineral palette and press it through the orthogonal 0°/90° woven textile halftone screen (`superthread-visuals/scripts/art.ts` and `scripts/weave.ts`), keeping UI chrome flat and neutral while every piece carries its own colour temperature and silhouette. For live animated site openers, flush-right chapter strips, monochrome portraits and video loops, use `@mk/plate` (`scripts/plate.ts`) on the matching 4 px orthogonal 0°/90° interlocked woven screen (key and plum in light; calm white dots with drifting `vivid` light breath and dark plum in dark). Reserve abstract `grid` and `planes` for quiet secondary chapter strips, never as a default artifact opener. A component takes at most one small detail, on 1 px Bayer tiles. Everything else stays flat: no noise, soft glow or misregistered type. Motion pauses offscreen and prints still under reduced motion and in print. A progress ramp moves with its fill. Detail: [texture](references/texture.md).
- **Motion.** Three durations (120, 180 and 240 ms) share one ease, `--ease-brand`. Reduced motion makes every duration zero.
- **Two surfaces.** Docs and public pages print on stock. A ship surface prints on the deep ground: the fleet rail and the ship's nav flat on it, the working panel raised on it.
- **One paper.** `@mk/paper` is the one white block on a page, for the thing the page is there for. It stays white in every theme: flat on a dark panel, on the slip rake and contact edge on a light one. A paper that hangs into the panel's margins, as `job-sheet` and `ReaderPaper` do, also draws a 1 px edge in `border` on a light page.

## Rows, behaviour and words

Every ship holds these. `DESIGN.md` carries each as a named rule.

- **Links.** A link prints in foreground, with a 1 px underline at rest in running text and on hover in chrome. `link-quiet` is the one second form.
- **Outward actions.** An action that leaves the app, such as a send, a publish or a share, prints `key`, never plum. A block that holds one is a key block, and its focus ring prints in the first ink.
- **Rows.** A status on a row is a fact the row is about: it prints through `Badge`, and only where the list exists to show status, such as a run or board table. A personal list prints none. A log prints how each entry ended as a plain word with no badge: `Done`, `Needs you`, `Failed`, `Skipped` or `Paused`. Ink follows what is open, so a failure a retry closed prints as quietly as done, and a ship's word is its own. A label prints as muted text, never as a badge. Age prints neutral and uncoloured, `Since Friday`, from `@mk/time-words`. Below a `job-sheet`, nothing looks like work: plain rows and a door, no boxes.
- **Timelines.** On a timeline solid means an event and nothing else: no elapsed fill, and nothing solid on a loading track.
- **Reading.** A reading page ends on one closing line in Erode italic at the lede step, in muted ink: `That's all for today.` It tells the reader the page is finished. `@mk/reader` prints it.
- **Numbers.** A page prints no number the app can't vouch for: no estimated total, no finish time, no streak and no missed count. A count in a nav never asks for attention: only decisions waiting may print as a backlog, and a library's item counts stay muted reference.
- **Behaviour.** A click never moves anything: slots stay reserved, a button holds its width when its word changes, a tick keeps its space, and a panel keeps its height when its content shortens. A button says what happens, and the primary names the step: `Open the mail`, `Read the draft`. `Start` prints only when there is no source to open. A page has one primary action. Enter never sends: a button that sends takes `ignoreEnter` and stays `type="button"`, and Space is its keyboard path.
- **Dropdowns.** A dropdown that picks a value, compact filters included, is `@mk/select`; install it when the app lacks it. Check the spacing on both sides of its chevron, and test the open list with the keyboard.
- **Keys.** A bare key answers only on the page, away from text and outside a modal, a menu or a list that jumps by letter, through `isPageKey` from `@mk/hotkey`.
- **Reads.** Clear prints only after a complete read: a failed or loading read isn't zero, and a stale read prints when it was last read. A refresh never moves a target: a newer version prints a quiet line and never swaps the body, a re-rank waits behind one line, and nothing re-picks on focus, because the click that focuses can land on the button.
- **Type.** Times, IDs, dates, code and any figure that must hold a column set in Fragment Mono, because Supreme and Erode have no tabular figures; never set entity names or prose descriptions in monospace (use `.tbl-prose` on document tables whose first column is prose). The meta step (11 px floor, never smaller) holds short uppercase legends, tags and group labels only, never multi-sentence captions or explanatory prose, which set in Supreme 13/20 natural sentence case with `text-wrap: pretty`. Keep heading hierarchy strict so sub-headings (such as `.claim-head` at `long` 26 px) stay visually below section heads (`section` 30 px) and body columns hold a comfortable 60 to 65 ch reading measure. A keycap sits beside a control or in a tooltip, never inside a button. A title in the display face prints in the first ink. A title that can run long prints through `fit-title`, which steps down by measurement and cuts at a word only when the whole title can't fit.
- **Frame.** At 900 px and below the frame scrolls with the page, and no ship re-sticks it. Every target on a phone is 44 px, through its box or a hit area, in hand-built nav as in an item. Hit areas never overlap. Only a link in running text keeps its line's height. On a 390 x 844 phone the job, its reason and its primary sit inside the first viewport.
- **Words.** Use natural sentence case across chrome, headings, labels, buttons and body copy (keep uppercase `Fragment Mono` metadata kickers and optional lowercase for the `superthread` wordmark). No em dashes. No word says someone is behind: overdue, late and missed print nowhere. A confirm's title names the action and its reach, its action repeats the verb, and its cancel stays plain: `Publish to everyone?`, `Publish`, `Cancel`. An aria label pairs a plain verb with the authored title in natural sentence case: `Mark done: <title>`. A schedule prints in plain words, `Every day at 07:00` or `When mail arrives`: no cron, and a timezone only when it differs. A cue states the gap in plain words: `48 min until standup`, never `before standup`, which implies a deadline. A stated reason says only what the record proves, in one sentence of at most 80 characters. A page prints one sentence saying what it is, only if that sentence changes what the reader does there.

## Build or restyle a fleet surface

1. **Install.** In a TanStack Start app on Tailwind 4, run:

   ```sh
   bunx --bun shadcn@latest init https://superthread.mauricekleine.com/r/init.json --base base -y
   bunx --bun shadcn@latest add @mk/tokens @mk/button
   ```

   Done when `components.json` maps `@mk` and the CSS entry imports `superthread.css` after Tailwind. Other layouts, version pins and plain CSS: [registry](references/registry.md).

2. **Set the mode on `<html>`.** `.dark` on `<html>` is dark mode; raised layers portal to `<body>` and take the document's mode. `themeScript` from `@mk/theme`, first in `<head>`, sets the class before anything paints, so the mode never flashes. The fleet shares one choice and `FleetRail`'s mode cell sets it, so a ship adds no toggle of its own.
3. **Compose from items.** Open the item's page on the site, then run `bunx --bun shadcn@latest add @mk/<item>`. For a page shell, a header, a list, cards, a table, a form or a loading, failed, empty or clear state, start from the matching block (`@mk/app-shell`, `@mk/list-rows`, `@mk/states` and the rest in [registry](references/registry.md)). Style app code with the token roles (`bg-primary`, `text-muted-foreground`, `border-border`) and utilities (`type-<step>`, `shadow-<lift>`, `texture-<detail>`), so the mode and the house ink reach everything. Values come from the tokens, and the mode comes from the `.dark` class: no hex values and no `dark:` classes in app code. A component the registry lacks is built on Base UI from the tokens, held to these rules, and proposed for the registry.
4. **Frame a ship.** Wrap the app in `FleetRail` with `current` set to the ship's id, `hrefs` only where a link differs from the fleet's (`"/"` for the app's own ship; every other ship and home default to their fleet urls), and the ship's nav as `sidebar`. The working panel sits beside it on the deep ground. The rail brings the skip link and `AppShellGround` is its `#main`; `html`'s ground, scrollbar, scroll padding, caret and tap highlight come from the tokens' base layer, so a ship writes none of them.
5. **Fix items at the source.** When an item is wrong, change it in `packages/superthread/items/` in the mauricekleine.com repo and ship a new version. A fleet ship takes a release with `mk apps sync <app> --pr`, or `--superthread <version>` for a release the template sits out. For one item, `add @mk/<item> --overwrite` takes it. `add --diff` previews at most five files and exits 0 either way, so the proof that an app matches the registry is a real `add <items> --overwrite --yes` in a copy, then `diff -r` (`references/registry.md`). Installed files stay as the registry writes them, so every app runs the same item. A ship never restyles an item from outside: no `[data-slot]` rule and no look class at a call site, since anything that changes how an item looks (colour, type, border, case) changes Superthread. Margins, widths and grid placement stay composition.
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

- [colour](references/colour.md): the wedge, every role, the house ink's states, the statuses, the ship spots, the deep ground and the code patch. Read it before choosing or checking any colour.
- [type and layout](references/type-and-layout.md): faces, type steps, space, rows, breakpoints, focus, elevation and motion.
- [texture](references/texture.md): screened fields, component details, levels, line screens, crop marks, plates, weave specs, concept art and the motion rule.
- [marks](references/marks.md): how a mark is drawn, its files and URLs, the home mark, icons, and adding a ship.
- [registry](references/registry.md): items and tiers, install, the CSS entry, pinning, plain CSS, fonts and origins, and updating.
- [interaction craft](references/interaction-craft.md): overlays, gestures, hover feedback and continuous updates.
- [data display](references/data-display.md): zero, missing values, comparisons and chart legends.
