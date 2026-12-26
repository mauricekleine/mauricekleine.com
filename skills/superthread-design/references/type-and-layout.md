# Type and layout

## Faces

Four faces, each with one job. The tokens load them; app code picks a face through a type step or the font roles (`font-display`, `font-sans`, `font-serif`, `font-mono`).

| Face          | Weights                 | Job                                                              |
| ------------- | ----------------------- | ---------------------------------------------------------------- |
| Unbounded     | 300; 400 for the wordmark | Titles, section heads, the board                                |
| Supreme       | 400, 500                | Controls, tables, notes, dialog titles and the body of docs pages |
| Erode         | 400, 400 italic, 500, 600 | The reading page, ledes and page titles                       |
| Fragment Mono | 400                     | IDs, times, figures that hold a column, code and uppercase metadata kickers |

Chrome (nav, labels, headings, buttons), body copy, explanatory figure captions and authored titles all use natural sentence case. Metadata kickers (`meta` step, 11 px legibility floor, never smaller) set in uppercase Fragment Mono for short tags and keys only, never multi-sentence captions. The `superthread` wordmark may stay lowercase as a brand mark. Supreme and Erode have no tabular figures, so times, IDs, dates, prices and any figure that must hold a column set in Fragment Mono, and numbers in a table align right; prose and entity names stay in Supreme (use `.tbl-prose` on document tables whose first column is a name). Apply `text-wrap: pretty` to body paragraphs, notes and table cells to prevent single-word orphans, and allow a subtle `+0.008em` tracking lift on dark-mode Erode reading prose to resist halation. A title in the display face prints in the first ink.

## Type steps

Each step is a `type-<step>` utility that sets face, size, line, tracking and weight together. Steps marked phone change at 600 px and below.

| step         | size / line | face                                   | use                         |
| ------------ | ----------- | -------------------------------------- | --------------------------- |
| `meta`       | 11 / 14     | Fragment Mono, caps, .14em              | legends and a list's group labels |
| `instrument` | 13 / 20     | Supreme 400                            | notes, badges, fact and toolbar labels, table heads, a quiet section head |
| `ui`         | 14 / 21     | Supreme 400                            | the interface's body        |
| `summary`    | 15 / 24     | Supreme 400                            | the text under a form title and a page head's meta line |
| `subtitle`   | 18 / 24     | Supreme 500                            | dialog titles, a quiet section head |
| `read`       | 19 / 32     | Erode 400 (phone 18 / 30)              | the reading page            |
| `lede`       | 21 / 33     | Erode 400 (phone 19 / 31)              | ledes, and in italic a reading page's closing line |
| `title`      | 22 / 28     | Unbounded 300, -0.02em                 | card, board and form titles, a section head in a panel |
| `long`       | 26 / 29     | Unbounded 300, -0.03em                 | `fit-title`'s last step, for a title too long for section |
| `section`    | 30 / 34     | Unbounded 300, -0.03em                 | a page head's title in a panel, a section head on the stock |
| `page`       | 34 / 40     | Erode 600 (phone 28 / 34)              | a reading sheet's heading and a reader's lead line |
| `headline`   | 40 / 44     | Unbounded 300, -0.03em                 | `fit-title`'s step for a title too long for hero, and its first step under a full panel's 784 px measure |
| `hero`       | 64 / 68     | Unbounded 300 (phone 52 / 56)          | a page head's title on the stock, or at `size="page"`, `fit-title`'s first step at a full panel's measure, and clear's claim below one |
| `display`    | 76 / 80     | Unbounded 300                          | the overview wordmark, and clear's claim at a full panel's measure |

The reading page sets Erode at 19 px on 32 px with a 27.5em measure (about 66 characters) on a 672 px sheet.

At 600 px and below every control that takes text (input, textarea and its code kind, select trigger, native select, the input group's and the combobox's inputs, the command input) sets 16 px, and a textarea 16 on 24, so iOS Safari never zooms the page in on focus. A hand-built field does the same.

The base layer sets `code` and `time` in Fragment Mono. A `time` inside a `p` or an `li` reads with its words; `ListRowAside` prints in mono, so a time there holds its column, and `ListRowWhen` holds a plain row's column in mono until a phone folds it under the title.

Links print in foreground, 4 px above their underline. A link in running text keeps a 1 px underline at rest, and inside `AppShellPanel` the base layer prints any anchor no item owns that way. A chrome link with no box, such as a row title or a door, underlines on hover. A nav item has a box, so it hovers with its fill. `link-quiet` is the one second form: a muted word that turns foreground on hover.

## Space and layout

- Space runs on a 4 px base: 4, 8, 12, 16, 24, 32, 48, 64 and 96.
- Rows: 56 px on the board, 48 px in a table, 32 px for a nav item (`--spacing-row-board`, `-table`, `-nav`), 40 px for a plain row and 36 px for one nested under a section head (`-plain`, `-nested`).
- The working panel's sides are `--spacing-panel-inset`, 48 px and 16 px at 600 px and below. A row that bleeds to the panel's edges reaches by that token: `-mx-panel-inset px-panel-inset`.
- On the stock a section head sits under its full-bleed rule, 64 px below the section before it and 44 px below the rule, with 24 px to its content. In documents (`@mk/doc`), activate the left Swiss reference rail (`--gut`, 96 px + 48 px gap) for numbered section markers instead of stacking uppercase eyebrows above every H2; keep sub-headings strictly below section heads (`.claim-head` at `long` 26 px under `section` 30 px) with a `5fr / 7fr` split so body copy sits at 60 to 65 characters; outset `.tbl-wrap:has(.texture-rowedge)` by `-16px` on desktop so cell text aligns optically flush with headings; and keep mobile `<= 600 px` stat grids on `minmax(0, 1fr)` with scaled `.stat-n` and responsive `.tbl-stack` rows (`[data-label]`) so wide numbers and tables never overflow 390 px. In a panel `section-header` leaves 48 px between sections and 16 px between its rule and its content, and `list-rows` straight under it hangs from that rule, as does a `data-table` fold whose first line is its own rule. A quiet head prints no rule and sits 4 px over its content, so a page of plain rows reads as one list of words, and its page sets the gap between sections.
- On a ship surface the working panel is at most 880 px wide and the reading sheet 672 px, both beside the fleet rail and the ship's nav. No ship widens the panel and there is no wide setting, so main content holds its place between pages. The reading page keeps a 264 px margin on the ground for its contents and progress.
- `AppShellPanel` is a size container, and text in it wraps anywhere, except inside a table's cells.
- A table that is a panel's main content takes `fold`: it reaches the panel's edges, and below 776 px of its own width each row folds into two lines, with no sideways scroll.
- A row that opens a detail sits in `TableDetail` on `data-table`: `TableDetailTrigger` is the row's name as a button that covers the row with a chevron at its end, and `TableDetailRow` opens underneath, lined up with the title. `TableSubRow` hangs a sub-entry off the row above, with a connector in the `rule` ink. Both take the same rows in a plain table and in the fold, and controls in a covered row stay their own targets.
- Json and keys go in `kind="code"` on `textarea`: mono at the instrument step, 16 on 24 on a phone like every field and five lines tall at either size, wrapped anywhere, with spellcheck and autocorrect off. Never `font-mono` on a plain field.
- A grid of things a person holds, such as sources, takes `tiles` on `item-cards`: ruled cells that reach the panel's edges under one rule in foreground, four columns from 832 px of list, three from 624 px and two below. One tile may print on paper, and it comes first.
- A nav's quiet second tier goes in `AppShellNavTier`, under a rule in muted words. `overflow` on `AppShellNav` puts that tier behind a `...` at 600 px and below.
- At 900 px and below the fleet rail becomes a 48 px bar above the panel, with 12 px of ground on each side of it. The frame scrolls with the page, and no ship re-sticks it. At 600 px and below the phone type steps apply.
- A ship's window scrolls what focus or a link brings into view 16 px clear of its top and bottom, from the base layer's scroll padding, so a ring never meets the window's edge. The frame never covers the panel at any width, so no nav's height adds to it.
- At 600 px and below every target reaches 44 px, in hand-built nav as in an item. A field, a tab, an option row or a joined button grows to 44 px, and so does a field row or a label holding a checkbox, radio or switch. A button, a toggle, a link part or a nav item keeps its box and takes the `hit-area` utility, which needs a positioned host. A scroller that holds hit areas takes `hit-area-scroller`, so their reach adds no scrollbar, and a link inside it is an `inline-block`. A row of nav items wraps on a 44 px pitch, and rail cells at 36 px or less carry a hit area as wide as their share. Hit areas never overlap, and only a link in running text keeps its line's height.

## Shape

- Radius 0 everywhere.
- Edges are 1 px.
- Horizontal rules belong to the page: they run to both window edges, past every column.

## Focus

- **Controls** (buttons, tabs, links, rail cells) take a 2 px plum ring at a 2 px offset. The tokens' base layer draws it on `:focus-visible` for every control role and anything else in the tab order. A link in running text, an anchor no item owns inside a paragraph, takes it flush to its sides and 2 px above and below its words, so the word space beside it keeps the ring off the words around it, and the line never moves. Inside the ship's nav the ring prints in `sidebar-foreground`, so the nav holds no plum. Inside a key block the ring prints in `first`, because the block sets `--ring` to `--first`.
- **Fields** (input, textarea, input group, the select trigger) own their focus. While the text control holds focus, the box's 1 px edge becomes a 2 px edge drawn inside it (`outline: 2px` at `-2px` offset, in `--fx`) and the caret takes the same ink. `--fx` is the ring's ink, so a field in the ship's nav or a key block takes that surface's ring, or the error ink when the field is invalid. The text never moves, and a disabled field takes no focus.
- **A button inside a field** (clear, reveal, a toggle) keeps its own 2 px ring, drawn inside itself, and the box stays at 1 px.
- **A control that covers its row** (a folded table's title link, a table's detail trigger) draws its ring on the cover, 2 px inside the row's edge, and keeps `outline-0` itself.
- **The code patch's copy link** draws its ring 4 px inside itself, in plum's dark value.

Every focusable element shows its ring or its edge. `outline-none` and `outline-hidden` stay out of the code: in Tailwind 4 both remove the ring.

## Elevation

One light from the upper left: shadows fall right and down at 3:2 and grow with the lift.

| Lift     | Shadow              | Where                                       |
| -------- | ------------------- | ------------------------------------------- |
| `slip`   | 6px 4px 6px -2px    | The lowest lift, for paper on a light page  |
| `leaf`   | 12px 8px 14px -4px  | Select list, toast, a floating sidebar     |
| `sheet`  | 27px 18px 26px -6px | Dialog, the board panel, the reading sheet  |
| `lifted` | 39px 26px 36px -8px | The highest lift; no item uses it yet       |

The utilities are `shadow-slip`, `shadow-leaf`, `shadow-sheet` and `shadow-lifted`. In light, a raised layer on stock prints its contact edge as a 50 percent screen 3 px right of the layer and 2 px below it. An app's own raised layer gets it the way the items do: `texture-contact` with `[--contact-lift:var(--elevation-<lift>-rake)]`, beside its `shadow-<lift>`. In dark the contact stays soft and the raised surface draws a 1 px lighter edge, because the dark ground is too near black for a shadow to show. Paper sets no `shadow-slip` beside the utility, so on a dark page it prints flat. The board and the reading sheet on the deep ground keep the soft shadow alone.

## Motion

| duration           | ms  |
| ------------------ | --- |
| `--duration-instant` | 120 |
| `--duration-quick`   | 180 |
| `--duration-travel`  | 240 |

Every transition uses `--ease-brand`, `cubic-bezier(0.22, 1, 0.36, 1)`: changes start fast and ease into place. Motion follows an action. The [plate motion rule](texture.md#proof-plates-documents-and-visuals) defines when a plate may move. Reduced motion makes every duration zero, and state changes still show. For overlays, gestures and continuous updates, read [interaction craft](interaction-craft.md).
