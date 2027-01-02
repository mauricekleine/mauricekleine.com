---
version: alpha
name: superthread
description: Maurice Kleine's design system for his fleet, v2. Key ink on white stock, one plum fill per viewport, screens only where you look.
# Colours are the tokens dist/v2/superthread.css emits. A key `x` is the variable `--x` on `:root` and `.light`;
# `dark-x` is the same variable under `.dark`. The css carries each as oklch(), which .impeccable/design.json
# records as `canonical`; the value here is the master world's hex (with its alpha, as rgb(), on the scrim) that
# the css is converted from. A role v1 did not declare is marked `# provisional`, as dist/v2/tokens.json marks it,
# until a later release confirms it. test/design-doc.test.ts holds every value below to the generated css.
colors:
  # light: --<role> on :root and .light
  background: "#ffffff"
  foreground: "#16181d"
  card: "#ffffff"
  card-foreground: "#16181d"
  popover: "#ffffff"
  popover-foreground: "#16181d"
  primary: "#aa337a"
  primary-foreground: "#ffffff"
  secondary: "#f1f1f1"
  secondary-foreground: "#16181d"
  muted: "#f9f9f9"
  muted-foreground: "#646465"
  accent: "#f7f2f4"
  accent-foreground: "#16181d"
  destructive: "#16181d"
  destructive-foreground: "#ffffff" # provisional
  border: "#e7e7e7"
  input: "#838384"
  ring: "#aa337a"
  sidebar: "#2e2f32"
  sidebar-foreground: "#ffffff"
  sidebar-primary: "#c074a1"
  sidebar-primary-foreground: "#16181d"
  sidebar-accent: "#503246"
  sidebar-accent-foreground: "#ffffff"
  sidebar-hover: "#4e4e50" # provisional
  sidebar-border: "#727273"
  sidebar-ring: "#c074a1"
  success: "#5e6e42" # provisional
  success-glyph: "#5e6e42" # provisional
  success-foreground: "#4c5a34" # provisional
  success-wash: "#f5f8f1" # provisional
  success-edge: "#b6bab0" # provisional
  info: "#405d7b" # provisional
  info-glyph: "#405d7b" # provisional
  info-foreground: "#3a5571" # provisional
  info-wash: "#f2f7fd" # provisional
  info-edge: "#afb6bf" # provisional
  warning: "#a48551" # provisional
  warning-glyph: "#a48551" # provisional
  warning-foreground: "#6f562a" # provisional
  warning-wash: "#faf6ef" # provisional
  warning-edge: "#cfc2b3" # provisional
  error: "#7c3832" # provisional
  error-glyph: "#813933" # provisional
  error-foreground: "#7c3832" # provisional
  error-wash: "#fef4f3" # provisional
  error-edge: "#843c36" # provisional
  error-solid: "#843c36" # provisional
  error-solid-foreground: "#ffffff" # provisional
  neutral: "#7d7e7e" # provisional
  neutral-glyph: "#7d7e7e" # provisional
  neutral-foreground: "#646465" # provisional
  neutral-wash: "#fafbfb" # provisional
  neutral-edge: "#bfc0c0" # provisional
  ground: "#2e2f32" # provisional
  ground-foreground: "#ffffff" # provisional
  rule: "#16181d" # provisional
  selection: "#eee3e8" # provisional
  disabled: "#bfc0c0" # provisional
  faint: "#f9f9f9" # provisional
  first: "#16181d" # provisional
  key: "#16181d" # provisional
  selected: "#16181d" # provisional
  scrim: "rgb(22 24 29 / 0.42)" # provisional
  code: "#16181d" # provisional
  code-foreground: "#ffffff" # provisional
  code-muted: "#bbbbbb" # provisional
  code-border: "#3e3f42" # provisional
  code-accent: "#c074a1" # provisional
  code-ring: "#c074a1" # provisional
  primary-hover: "#9a2f6f" # provisional
  primary-press: "#8b2b65" # provisional
  secondary-hover: "#e7e7e7" # provisional
  secondary-press: "#d7d7d8" # provisional
  control-hover: "#f9f9f9" # provisional
  control-press: "#f1f1f1" # provisional
  raised-hover: "#f9f9f9" # provisional
  raised-press: "#f1f1f1" # provisional
  destructive-hover: "#646465" # provisional
  destructive-press: "#727273" # provisional
  raised-edge: "transparent" # provisional
  chart-1: "#2d9ff2" # provisional
  chart-2: "#a970f0" # provisional
  chart-3: "#39b357" # provisional
  chart-4: "#e3ae34" # provisional
  chart-5: "#e9772a" # provisional
  ship-orbit: "#2d9ff2" # provisional
  ship-quanta: "#39b357" # provisional
  ship-trisys: "#e9772a" # provisional
  ship-constellation: "#a970f0" # provisional
  ship-artifacts: "#e3ae34" # provisional
  ship-telemetry: "#14b8a6" # provisional
  ship-soliton: "#6272e9" # provisional
  ship-hyperspeed: "#ed2e83" # provisional
  ship-thuis: "#f53321" # provisional
  shadow-ink: "#020203" # provisional
  # dark: --<role> under .dark
  dark-background: "#16181d"
  dark-foreground: "#e7e7e7"
  dark-card: "#242629"
  dark-card-foreground: "#e7e7e7"
  dark-popover: "#242629"
  dark-popover-foreground: "#e7e7e7"
  dark-primary: "#c074a1"
  dark-primary-foreground: "#16181d"
  dark-secondary: "#3e3e40"
  dark-secondary-foreground: "#e7e7e7"
  dark-muted: "#242629"
  dark-muted-foreground: "#b2b2b2"
  dark-accent: "#503246"
  dark-accent-foreground: "#e7e7e7"
  dark-destructive: "#e7e7e7"
  dark-destructive-foreground: "#16181d" # provisional
  dark-border: "#37373a"
  dark-input: "#888889"
  dark-ring: "#c074a1"
  dark-sidebar: "#0d0f12"
  dark-sidebar-foreground: "#e7e7e7"
  dark-sidebar-primary: "#c074a1"
  dark-sidebar-primary-foreground: "#16181d"
  dark-sidebar-accent: "#503246"
  dark-sidebar-accent-foreground: "#e7e7e7"
  dark-sidebar-hover: "#424243" # provisional
  dark-sidebar-border: "#727273"
  dark-sidebar-ring: "#c074a1"
  dark-success: "#95a67b" # provisional
  dark-success-glyph: "#95a67b" # provisional
  dark-success-foreground: "#95a67b" # provisional
  dark-success-wash: "#2c322a" # provisional
  dark-success-edge: "#636f53" # provisional
  dark-info: "#94b0cd" # provisional
  dark-info-glyph: "#94b0cd" # provisional
  dark-info-foreground: "#94b0cd" # provisional
  dark-info-wash: "#2c343e" # provisional
  dark-info-edge: "#627589" # provisional
  dark-warning: "#e6c99a" # provisional
  dark-warning-glyph: "#e6c99a" # provisional
  dark-warning-foreground: "#e6c99a" # provisional
  dark-warning-wash: "#423b31" # provisional
  dark-warning-edge: "#9a8667" # provisional
  dark-error: "#dca59a" # provisional
  dark-error-glyph: "#dca59a" # provisional
  dark-error-foreground: "#dca59a" # provisional
  dark-error-wash: "#3f3131" # provisional
  dark-error-edge: "#a55b4e" # provisional
  dark-error-solid: "#a55b4e" # provisional
  dark-error-solid-foreground: "#ffffff" # provisional
  dark-neutral: "#888889" # provisional
  dark-neutral-glyph: "#888889" # provisional
  dark-neutral-foreground: "#9f9f9f" # provisional
  dark-neutral-wash: "#2e2f32" # provisional
  dark-neutral-edge: "#5a5b5c" # provisional
  dark-ground: "#0d0f12" # provisional
  dark-ground-foreground: "#e7e7e7" # provisional
  dark-rule: "#727273" # provisional
  dark-selection: "#71455f" # provisional
  dark-disabled: "#5c5c5e" # provisional
  dark-faint: "#2e2f32" # provisional
  dark-first: "#ffffff" # provisional
  dark-key: "#16181d" # provisional
  dark-selected: "#e7e7e7" # provisional
  dark-scrim: "rgb(0 0 0 / 0.6)" # provisional
  dark-code: "#0d0f12" # provisional
  dark-code-foreground: "#e7e7e7" # provisional
  dark-code-muted: "#b2b2b2" # provisional
  dark-code-border: "#37373a" # provisional
  dark-code-accent: "#c074a1" # provisional
  dark-code-ring: "#c074a1" # provisional
  dark-primary-hover: "#cd80ad" # provisional
  dark-primary-press: "#d88eb9" # provisional
  dark-secondary-hover: "#494a4c" # provisional
  dark-secondary-press: "#5c5c5e" # provisional
  dark-control-hover: "#242629" # provisional
  dark-control-press: "#37373a" # provisional
  dark-raised-hover: "#37373a" # provisional
  dark-raised-press: "#494a4c" # provisional
  dark-destructive-hover: "#cccccc" # provisional
  dark-destructive-press: "#ababab" # provisional
  dark-raised-edge: "#494a4c" # provisional
  dark-chart-1: "#55acf3" # provisional
  dark-chart-2: "#b085ec" # provisional
  dark-chart-3: "#4ec769" # provisional
  dark-chart-4: "#e7b546" # provisional
  dark-chart-5: "#f38745" # provisional
  dark-ship-orbit: "#55acf3" # provisional
  dark-ship-quanta: "#4ec769" # provisional
  dark-ship-trisys: "#f38745" # provisional
  dark-ship-constellation: "#b085ec" # provisional
  dark-ship-artifacts: "#e7b546" # provisional
  dark-ship-telemetry: "#2dd4bf" # provisional
  dark-ship-soliton: "#6a7be5" # provisional
  dark-ship-hyperspeed: "#e63281" # provisional
  dark-ship-thuis: "#ed3726" # provisional
  dark-shadow-ink: "#000000" # provisional
typography:
  meta:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.14em
  instrument:
    fontFamily: "Supreme, ui-sans-serif, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  ui:
    fontFamily: "Supreme, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
  summary:
    fontFamily: "Supreme, ui-sans-serif, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
  subtitle:
    fontFamily: "Supreme, ui-sans-serif, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
  read:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 32px
  read-phone:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 30px
  lede:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 33px
  lede-phone:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 31px
  title:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontSize: 22px
    fontWeight: 300
    lineHeight: 28px
    letterSpacing: -0.02em
  long:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontSize: 26px
    fontWeight: 300
    lineHeight: 29px
    letterSpacing: -0.03em
  section:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontSize: 30px
    fontWeight: 300
    lineHeight: 34px
    letterSpacing: -0.03em
  page:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.01em
  page-phone:
    fontFamily: "Erode, ui-serif, Georgia, serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.01em
  headline:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontSize: 40px
    fontWeight: 300
    lineHeight: 44px
    letterSpacing: -0.03em
  hero:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontSize: 64px
    fontWeight: 300
    lineHeight: 68px
    letterSpacing: -0.04em
  hero-phone:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontSize: 52px
    fontWeight: 300
    lineHeight: 56px
    letterSpacing: -0.04em
  display:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontSize: 76px
    fontWeight: 300
    lineHeight: 80px
    letterSpacing: -0.04em
  wordmark:
    fontFamily: "Unbounded, ui-sans-serif, sans-serif"
    fontWeight: 400
    letterSpacing: -0.02em
rounded:
  radius: 0px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "6": 24px
  "8": 32px
  "12": 48px
  "16": 64px
  "24": 96px
  row-board: 56px
  row-table: 48px
  row-nav: 32px
  row-plain: 40px
  row-nested: 36px
  panel-inset: 48px
---

# Design System: superthread

## Overview

**Creative North Star: "The two-ink proof"**

Superthread prints every fleet surface the way a two-ink proof prints: key ink on white stock, one plum fill per viewport, and 1-bit screens only where the eye is meant to rest. The master world's own thesis states the rule the rest follows: flat where you read, screened where you look. Words, numbers, data and code always sit on flat ink. Screened fields sit beside content. A component takes at most one small detail.

The register is quiet and exact. Square corners, 1 px edges and horizontal rules that reach both window edges carry the structure, and the panels and accents stay flat. Dark mode is the same proof printed white on key: every neutral in both modes is a tint of the two inks, mixed in linear light, and most sit on one eleven-step wedge. There are two surfaces. Docs and public pages print on the stock. A ship's working surface prints on the deep ground, with the fleet rail and the ship's nav flat on the ground and the working panel raised on it by a soft rake from the upper left.

Every value comes from one source, `tokens/master.json`, vendored unchanged from the approved master world. `scripts/generate.ts` emits it as `dist/v2/superthread.css` (Tailwind 4), `dist/v2/superthread-plain.css` (no Tailwind) and `dist/v2/tokens.json`, and the `@mk` registry installs it into apps. The frontmatter above restates the emitted colour, type, radius and space tokens; motion, elevation, breakpoints and texture live in `.impeccable/design.json`, because the format has no place for them.

**Key Characteristics:**

- Two inks: key `#16181d` on white stock `#ffffff`, and white on key in dark. Every neutral is a tint of the two.
- One house ink, plum (`#aa337a`, dark `#c074a1`): one fill per viewport, on paper only, in the deep value.
- Five statuses at badge scale only, each with its glyph square and its word. Failed is the one solid badge.
- Seven ship spots that print only in their marks and chart series.
- Four faces with one job each: Unbounded, Supreme, Erode and Fragment Mono.
- Radius 0, 1 px edges, full-bleed rules.
- One focus ring for controls and one inside edge for fields.
- Raised layers lift by a raked shadow; in light their contact edge prints as a 50 percent screen.
- One paper per page: a white block that stays white in every theme.
- Three durations on one ease. Reduced motion zeroes them and keeps every state.

## Colors

A two-ink palette: the key and its wedge carry everything neutral and every state a control shows, plum carries the one fill and the focus signal, and colour beyond those two lives only in status badges, ship marks and chart series.

App code names the role (`bg-primary`, `text-muted-foreground`, `border-input`), never a value; the `.dark` class on `<html>` switches every role at once. `.light` inside a dark page, or `.dark` inside a light one, makes an island in the other mode.

### Primary

- **Plum, the house ink** (`primary` and `ring`: `#aa337a`, dark `#c074a1`): the primary button on paper, focus rings, the rail's corner mark and home cell, and the second plate of the opener and figures. It is the only chromatic ink a control ever takes. Links, the tab bar, ticks, switches, sliders, progress and the row edge print in foreground. The label on it, `primary-foreground` (stock in light, key in dark), measures 6.06:1 in light and 5.29:1 in dark.
- **Plum, hover and pressed** (`primary-hover` `#9a2f6f` / `#cd80ad`, `primary-press` `#8b2b65` / `#d88eb9`): in light the ink overprints darker; in dark it lifts in lightness. A pressed primary button adds a 1 px key inset.
- **Plum tints** (`accent` `#f7f2f4` / `#503246`, house 12 and 14; `selection` `#eee3e8` / `#71455f`, house 24 and 30): `selection` prints selected text, and `accent` is shadcn's tint role, which no item prints. Words inside these fills print in `foreground` or `muted-foreground`, never in plum.

### Neutral

- **Selected** (`selected`: `#16181d`, dark `#e7e7e7`, `foreground` in each mode): the current item in a nav, wherever it is drawn. The frame pins it to `sidebar-foreground` and the ground to `ground-foreground`, so a current item matches the words beside it, and the panel returns it to `foreground`. This role is new in v2 and provisional.
- **Key** (`foreground` `#16181d`, also `key` in both modes and `first` in light): the first ink. In dark the first ink is white (`first` `#ffffff`), and words print in paper 80 (`dark-foreground` `#e7e7e7`).
- **Stock** (`background`, `card`, `popover`: `#ffffff`; dark `background` `#16181d`, dark `card` and `popover` `#242629`): the paper. In light every raised surface is the stock itself; in dark it lifts one wedge step and draws a 1 px edge. `--surface` names the fill a part sits on: the working panel, paper and a card set it to `card`; the dialog, the alert dialog, the sheet and the popovers the nav opens set it to `popover`; the app's ground and the nav set it to the ground; and on the stock it falls back to `background`. A part that knocks a line out with the fill beneath it, such as the day line's now mark and brief or a field separator's words, fills with `--surface`, so it never prints a box of the wrong fill on a raised surface.
- **The wedge.** In light the key prints over white at 100, 98, 88, 78, 64, 48, 32, 20, 12, 5 and 0 percent; in dark white prints over key at 80, 60, 44, 24, 16, 10, 6, 4, 3, 1 and 0. Each neutral role names its tint. Light: `muted-foreground` key 88 (`#646465`), `input` 78 (`#838384`), `disabled` 48 (`#bfc0c0`), `border` 20 (`#e7e7e7`), `secondary` 12 (`#f1f1f1`), `muted` and `faint` 5 (`#f9f9f9`). Dark: `muted-foreground` 44 (`#b2b2b2`), `input` 24 (`#888889`), `rule` 16 (`#727273`), `disabled` 10 (`#5c5c5e`), `secondary` 4 (`#3e3e40`), `border` 3 (`#37373a`), `faint` 2 (`#2e2f32`, between the wedge's 3 and 1), `muted` 1 (`#242629`).
- **Rule** (`rule`: key in light, `#727273` in dark): the page's full-bleed rules, stronger than `border`.
- **Destructive is key** (`destructive` `#16181d` / `#e7e7e7`): a destructive action prints in the first ink with the trash glyph and its word, and off paper as the outline. Red is a status colour.
- **Control states**: `secondary-hover` and `-press`; `control-hover` and `-press` for outline and ghost; `raised-hover` and `-press` for options and buttons on a raised layer; `destructive-hover` and `-press` for every fill in the first ink. Light overprints key tints; dark lifts paper tints. `raised-edge` is transparent in light and paper 6 (`#494a4c`) in dark, the 1 px edge a raised surface draws there.
- **The deep ground** (`ground` `#2e2f32`, key 98; dark `#0d0f12`, key printed twice; `ground-foreground` `#ffffff` / `#e7e7e7`): the field a ship surface prints on, dark in both modes. What prints flat on it takes the dark palette in both modes, which the `sidebar-*` roles carry: `sidebar-primary` and `sidebar-ring` are plum's dark value, `sidebar-accent` is `#503246`, `sidebar-border` is `#727273`, and `sidebar-hover` is paper 5 over the ground (`#4e4e50` / `#424243`).
- **The code patch** (`code` `#16181d` / `#0d0f12`, `code-foreground`, `code-muted` for the prompt, `code-border` for separators): install lines and code blocks print dark in both modes. Package names and the copy link's ring (`code-accent`, `code-ring`) print in plum's dark value `#c074a1` in both modes.
- **Scrim** (`scrim`: the key at 42 percent in light, black at 60 percent in dark): the field under a modal layer, with no blur.
- **Shadow ink** (`shadow-ink`: `#020203`, the key printed twice, in light; `#000000` in dark): every shadow and the contact screen.

### Status

Five states, at badge scale only. A badge is a fill near the stock (`-wash`), a 1 px edge at about half strength (`-edge`: the glyph over the stock in linear light, 0.60 in light and 0.40 in dark), a 14 px glyph square at full strength (`-glyph`) and the word (`-foreground`). The states part by glyph, word and square, never by colour alone. These roles are new in v2 and provisional.

| state   | role      | glyph | light glyph / word    | dark glyph / word     |
| ------- | --------- | ----- | --------------------- | --------------------- |
| done    | `success` | tick  | `#5e6e42` / `#4c5a34` | `#95a67b` / `#95a67b` |
| running | `info`    | i     | `#405d7b` / `#3a5571` | `#94b0cd` / `#94b0cd` |
| waiting | `warning` | pause | `#a48551` / `#6f562a` | `#e6c99a` / `#e6c99a` |
| failed  | `error`   | cross | `#813933` / `#7c3832` | `#dca59a` / `#dca59a` |
| queued  | `neutral` | dash  | `#7d7e7e` / `#646465` | `#888889` / `#9f9f9f` |

- `success`, `info` and `warning` are the glyph inks under shadcn's names. `error` is the error text and the invalid field's edge, which follow failed.
- Failed is madder, the fleet's one red, and the one solid badge: `error-solid` (`#843c36` / `#a55b4e`) under `error-solid-foreground` (`#ffffff`). Its form makes it the most urgent state, so its ink stays at chroma 0.11 or less and 12 or more from plum (oklab delta E x 100).
- Every word clears its floor on its own fill, and every glyph on its fill and on `background`, `card` and `muted`; `test/contrast.test.ts` ports each check the master world runs.

### Ship spots

Each ship has one bright spot. It prints in the ship's mark (so its rail cell and fleet row) and in its chart series, and nowhere else. `--ship-<id>` names each; `--chart-1` to `--chart-5` are orbit, constellation, quanta, artifacts and trisys. These roles are new in v2 and provisional.

| ship          | spot         | light     | dark      | line screen angle |
| ------------- | ------------ | --------- | --------- | ----------------- |
| orbit         | comet blue   | `#2d9ff2` | `#55acf3` | 45                |
| quanta        | quark green  | `#39b357` | `#4ec769` | 90                |
| trisys        | flare orange | `#e9772a` | `#f38745` | 27                |
| constellation | nova violet  | `#a970f0` | `#b085ec` | 63                |
| artifacts     | manila gold  | `#e3ae34` | `#e7b546` | 135               |
| telemetry     | tachyon teal | `#14b8a6` | `#2dd4bf` | 153               |
| soliton       | canal indigo | `#6272e9` | `#6a7be5` | 117               |
| hyperspeed    | warp pink    | `#ed2e83` | `#e63281` | 1                 |
| thuis         | hearth red   | `#f53321` | `#ed3726` | 2                 |

Every spot stays at least 10 from plum (oklab delta E x 100), and its dithered region clears 3:1 on its mark's tile. A ship the master world doesn't name, such as telemetry or hyperspeed, takes its spot and angle from `marks/fleet.json`; its role and line screen are generated like the others. An angle the world has no screen for mirrors its screen at 180 minus that angle, or takes the nearest one.

### Screens

A screen is a 1-bit pattern that stands in for a tint. Document plates (`@mk/plate`) print an orthogonal 0°/90° interlocked woven halftone at a 4 CSS px pitch (key at 0°, plum shifted half-period at 90°); legacy site fields (`@mk/field-art` and `@mk/weave`) print round dots at a 4 CSS px pitch (key at 45°, plum at 15°). Tone sets dot area. Each live sample is one device pixel, so the pitch holds through fractional device pixel ratios. Plates carry two samples per CSS pixel and print at their native CSS size. Component details, progress, the empty wedge and marks use a 4 × 4 Bayer tile at one CSS pixel per cell. Bayer coverage comes in steps of 6.25 percent. A tile at 50 percent (`--texture-b50`) fills eight cells and a tile at 18.75 percent (`--texture-b19`) fills three. Half coverage is the in-between state and solid is the settled one.

| place             | what prints                                                        | where it ships                            |
| ----------------- | ------------------------------------------------------------------ | ----------------------------------------- |
| opener            | a framed 4 px orthogonal woven plate or site field beside the head | `@mk/plate`, `@mk/field-art` or plates    |
| chapter break     | a framed 4 px orthogonal woven plate paired with a plum bar        | `@mk/plate`, `@mk/doc`                    |
| figures           | concept art or framed subjects on the two-ink dot screen           | `@mk/plate`, `@mk/field-art` or stills    |
| marks             | the ship's spot region at 50 percent                               | the mark SVGs                             |
| state fields      | the progress fill's leading 24 px, from solid to the stock         | `texture-ramp` in `Progress`              |
| empty and loading | a light wedge of the first ink                                     | empty plates; `Skeleton` for loading rows |
| weave (legacy)    | a solid breaking into a screen beside a hero or a band             | `@mk/weave`                               |

A chart series prints in its ship's spot as a line screen at the ship's angle, so it reads by colour first and by angle without colour: 1 px lines knocked out to the stock every 4 px, repeated in the legend. The six component details are under Components.

Crop marks are 10 px corner ticks, 16 px outside a contained field. A field that meets the window edge drops its marks. `scripts/texture/build.py plates` builds contained fields as pairs of binary masks per mode. CSS prints the first ink and plum into the masks. The same builder prints the empty wedge as an indexed image per mode. `texture/plates.sha256` holds the pixel hashes.

`@mk/plate` is the unified screen for document openers, chapter breaks and framed visual plates. It prints on a 4 CSS px orthogonal 0°/90° interlocked woven screen (key at 0°, plum shifted half-period at 90°) with a slow drifting light breath (vivid by default). In light mode the 0° key plate prints dark ink on white stock while light breath opens threads toward white paper and warms the 90° plum plate across the lit sweep. In dark mode the 0° key plate rests as calm white dots on dark stock (~48 percent density) and light breath illuminates them upward (~88 percent) while overprinting 90° dark plum (`#c074a1`). When a plate has a real subject image, pass `src`; when no image exists, derive blocky proportional `planes` or an architectural `grid` from the document's own structure (or a custom `draw` callback), never reusing one canned preset across documents and never using wavy lines, moving orbs or cut-plane horizons. Light breath pauses offscreen, when the tab hides, under `prefers-reduced-motion: reduce`, and in print.

A public site opener may sit on a full-bleed dark island in both modes: key on a light page, deep ground on a dark page. Where a field joins the body, its solid takes the page's stock below the plum thread. A boxed page column's side rules rise through the solid and stop at the thread, so the page's stock and its rules reach the field together. A ship's page head takes a slim band.

`@mk/weave` remains exported for legacy surfaces and existing documents. A weave runs right beside a solid or down beneath it, driven by a spec line (`held`, `steady`, `bet`, `fade`). New documents use `@mk/plate` instead of `@mk/weave`.

A field gives the concept a verb and draws it as a smooth edge. One solid meets the frame, a ramp breaks into stock, and a knot lights one plum thread. Open cells take the stock of the scope. Use [superthread-visuals](../../skills/superthread-visuals/SKILL.md) for concept art in figures and openers.

**The One House Ink Rule.** One plum fill per viewport, on paper only, in the deep value. As ink it prints only in the focus signal, the rail's corner mark and home cell, the plates, the code accent and a ship's mark. The focus signal is the ring, a field's focus edge and its caret, and it doesn't count against the fill. A ship never sets a control colour, and no status or spot ink fills a control.

**The Outward Action Rule.** An action that leaves the app, such as a send, a publish or a share, prints `key`, never plum. A block that holds one is a key block, and its focus ring prints in the first ink.

**The Badge Scale Rule.** Status colour prints at badge scale only, always with its glyph square and its word. Failed is the one solid badge, and red never fills a button.

**The Spot Rule.** A ship's spot prints in its mark and its chart series and nowhere else; a ship is told apart by its mark.

**The Flat Where You Read Rule.** A screen never prints behind words, numbers, data or code.

## Typography

**Display Font:** Unbounded (with ui-sans-serif, sans-serif), 300; 400 for the wordmark
**Body Font:** Supreme (with ui-sans-serif, system-ui, sans-serif), 400 and 500
**Reading Font:** Erode (with ui-serif, Georgia, serif), 400, 400 italic, 500 and 600
**Label/Mono Font:** Fragment Mono (with ui-monospace, monospace), 400

**Character:** a wide geometric display face held to light weights for titles, a plain grotesque that runs the interface, a warm serif kept for reading, and a mono for everything counted or quoted. Each face has one job, and no face stands in for another.

The faces load from superthread's own host. Unbounded and Fragment Mono load on any origin; Supreme and Erode load only on Maurice's own origins and localhost, and other origins print those two in system fonts.

### Hierarchy

Each step is a `type-<step>` utility that sets face, size, line, tracking, weight and case together. Steps with a phone value change at 600 px and below.

- **Meta** (Fragment Mono 400, 11/14 px, 0.14em, caps): legends and the group labels inside a select, menu or command list. A label anywhere else sets at the instrument step, so a page prints no stack of caps labels.
- **Instrument** (Supreme 400, 13/20 px): notes, captions, badges, small controls, fact labels, toolbar group labels, table heads and a quiet section head.
- **UI** (Supreme 400, 14/21 px): the interface's body; the base layer sets `body` to 14 px at 1.5. A field's text sets 16 px at 600 px and below (see Fields).
- **Summary** (Supreme 400, 15/24 px): the text under a form section's title and a page head's meta line.
- **Subtitle** (Supreme 500, 18/24 px): dialog titles, and a quiet section head.
- **Read** (Erode 400, 19/32 px; phone 18/30): the reading page, on a 27.5em measure (about 66 characters).
- **Lede** (Erode 400, 21/33 px; phone 19/31): the sentence under a page title, on a panel and on the stock alike, on the reading measure. In italic and muted ink it's a reading page's closing line.
- **Title** (Unbounded 300, 22/28 px, -0.02em): card, board and form titles, and a section head in a panel.
- **Long** (Unbounded 300, 26/29 px, -0.03em): `fit-title`'s last step, for a title too long for section.
- **Section** (Unbounded 300, 30/34 px, -0.03em): a page head's title in a panel, and a section head on the stock.
- **Page** (Erode 600, 34/40 px, -0.01em; phone 28/34): a reading sheet's heading and a reader's lead line.
- **Headline** (Unbounded 300, 40/44 px, -0.03em): `fit-title`'s step for a title too long for hero, and its first step under a full panel's 784 px measure.
- **Hero** (Unbounded 300, 64/68 px, -0.04em; phone 52/56): a page head's title on the stock, or at `size="page"`, `fit-title`'s first step at a full panel's measure, and clear's claim below one.
- **Display** (Unbounded 300, 76/80 px, -0.04em): the overview's wordmark line, and clear's claim at a full panel's measure.

The base layer sets `code` and `time` in Fragment Mono. A `time` inside a `p` or an `li` reads with its words, so a time in a sentence or a row's meta line holds no column; `ListRowAside` prints in mono, so a time there still does, and `ListRowWhen` holds a plain row's column in mono until a phone folds it under the title.

The superthread wordmark sets in Unbounded 400 at -0.02em.

**The One Job Rule.** Unbounded sets display lines, Supreme the interface, Erode reading, and Fragment Mono ids, times, figures that hold a column, code and caps legends. A face never does another's job.

**The Sentence Case Rule.** Nav, labels, headings, buttons and every served label, screen-reader text included, use natural sentence case. Metadata kickers in Fragment Mono stay uppercase, the superthread wordmark stays lowercase, and authored titles keep their own casing.

**The Tabular Rule.** Times and any figure that must hold a column set in Fragment Mono, because Supreme and Erode have no tabular figures. Numbers in a table align right.

**The First Ink Rule.** A title in the display face prints in the first ink.

## Layout

Space runs on Tailwind's default 4 px step, used at 4, 8, 12, 16, 24, 32, 48, 64 and 96 px; the frontmatter keys are the Tailwind multipliers (`gap-4` is 16 px). Rows have their own tokens: 56 px on a board (`--spacing-row-board`), 48 px in a table (`--spacing-row-table`) and 32 px for a nav item (`--spacing-row-nav`), each plus its 1 px rule, and the fleet adds two rows with no rule: 40 px for a plain row (`--spacing-row-plain`) and 36 px for a plain row nested under a section head (`--spacing-row-nested`). The working panel's sides are `--spacing-panel-inset`, 48 px and 16 px at 600 px and below, and a row that bleeds to the panel's edges reaches by that token (`-mx-panel-inset px-panel-inset`), so no bleed restates the number.

- **Sections.** On the stock a section head sits under its full-bleed rule, 64 px below the section before it and 44 px below the rule, with 24 px to its content. In a panel `section-header` leaves 48 px between sections and 16 px between its rule and its content, and `list-rows` straight under it hangs from that rule, as does a `data-table` fold whose first line is its own rule, so the two never print 16 px apart; panes pad 36 to 48 px. A quiet head prints no rule and sits 4 px over its content, so a page of plain rows reads as one list of words, and its page sets the gap between sections.
- **Docs and public pages** print on the stock, with full-bleed rules, a boxed nav and an aside, and no fleet rail.
- **Ship surfaces** print on the deep ground: the fleet rail and the ship's nav flat on it, the working panel raised on it. The base layer gives a ship's `html` the ground and its scrollbar, keyed to `data-mk="fleet-rail"`, so the window never shows stock past the page's edge and a page with no rail stays on stock. It also gives the window 16 px of scroll padding at its top and bottom, so an element that focus or a link brings into view lands with its ring clear of the window's edge. No nav's height adds to it: above 900 px the frame sticks beside the panel, and at 900 px and below it scrolls with the page, so it never covers what scrolls into view. The working panel is at most 880 px wide. No ship widens it and there is no wide setting, so main content holds its place between pages. The reading sheet is 672 px with 72 px of padding, and the reading page keeps a 264 px margin on the ground for its contents and progress. A `reader` prints inside the working panel with its rail in the panel's own width, so it needs no margin on the ground. The panel is a size container, and text in it wraps anywhere, except inside a table's cells.
- **Breakpoints.** At 900 px and below the fleet rail becomes a 48 px bar of 32 px marks above the panel, the current cell neutral on its plum corner mark, with 12 px of ground on each side of the panel. The frame scrolls with the page, and no ship re-sticks it. At 420 px and below the bar spans the width and its cells share it, at 36 px or less, each with a hit area as wide as its share up to 44 px, so the whole rail fits a phone. At 600 px and below the phone type steps and the phone plates apply, and every target reaches 44 px: a field, a tab, an option row or a joined button grows to 44 px, a stacked choice takes a 44 px row, and a button, a toggle, a link part or a nav item keeps its box and takes the `hit-area` utility. A scroller counts a hit area's reach as content, so one that holds hit areas takes `hit-area-scroller`, as the table's does, and a link inside it is an `inline-block`. Hand-built nav holds the same target. The site adds two of its own for its docs shell (1279 px, where the masthead and aside tighten, and 1099 px, where the aside drops below the page); they are the site's, not the tokens'.

**The Full Bleed Rule.** Horizontal rules belong to the page: they run to both window edges, past every column, and no column stops them.

**The Phone Target Rule.** Every target on a phone is 44 px, through its box or a hit area, in hand-built nav as in an item. Hit areas never overlap. Only a link in running text keeps its line's height.

**The First Viewport Rule.** On a 390 x 844 phone the job, its reason and its primary sit inside the first viewport.

## Elevation & Depth

Surfaces are flat at rest, and depth comes from two things: the deep ground under a ship's working panel, and four raked lifts for layers that float. One light falls from the upper left, so every shadow falls right and down at 3:2 and grows with the lift, with a contact shadow under the edge and square corners.

### Shadow Vocabulary

Each lift is a soft rake plus a contact shadow, in the shadow ink: in light `#020203` at 62 percent with the contact at 30; in dark black at 85 percent with the contact at 40, plus a 1 px `raised-edge` inset. The utilities are `shadow-slip`, `shadow-leaf`, `shadow-sheet` and `shadow-lifted`.

- **Slip** (`box-shadow: 6px 4px 6px -2px <ink>, 1px .7px 1px <contact>`): the lowest lift, for paper on a light page.
- **Leaf** (`box-shadow: 12px 8px 14px -4px <ink>, 2px 1.3px 2px <contact>`): the select list, toasts, and a floating or inset sidebar.
- **Sheet** (`box-shadow: 27px 18px 26px -6px <ink>, 5px 3.4px 5px <contact>`): dialogs, the sheet, the board panel and the reading sheet.
- **Lifted** (`box-shadow: 39px 26px 36px -8px <ink>, 6px 4px 6px <contact>`): the highest lift. No item uses it yet.

### The contact edge

On the stock in light, a raised layer drops its blurred contact and prints it as a screen instead: the shadow ink at 50 percent, 3 px right of the layer and 2 px below it at every lift, clipped to the L outside the layer. It is `texture-contact`, and the layer sets `--contact-lift` to its rake alone (`--elevation-<lift>-rake`). The select list, toasts, the dialog and paper carry it. In dark the screen would print black on key, so it is not drawn: dark layers keep the soft contact and lift by their lighter stock and 1 px edge. Paper sets no `shadow-slip` beside the utility, so on a dark page it prints flat. A layer that carries the contact edge stays positioned and never clips its own overflow, or the screen disappears.

The board and the reading sheet on the deep ground keep their soft rake and print no screen; a screen of key on the ground would read as a dotted band beside the data.

**The One Light Rule.** Every shadow falls right and down from one upper-left light, and its length grows with the lift. No stock shadow, no centred glow and no backdrop blur.

**The Edge Not Field Rule.** A layer's contact screen covers no more than its own edge would, so no dots fall on the words beyond it.

## Shapes

The form language is square and ruled: `--radius` and every `--radius-*` emit 0px, edges are 1 px, and rules run full bleed. Fields take the `input` ink as their edge, the separator and quiet edges take `border`, a table head's rule takes `foreground`, and the page's full-bleed rules take `rule`.

### Focus

- **Controls** (buttons, tabs, links, rail cells, checkboxes) take a 2 px plum ring at a 2 px offset. The tokens' base layer draws it on `:focus-visible` for links, buttons, summaries, every control role and anything else in the tab order, so a focusable element with no skin of its own still shows it. A link in running text, an anchor no item owns inside a paragraph, takes the ring flush to its sides and 2 px above and below its words: a word space is narrower than a ring 2 px out, so the space keeps the ring off the words around it. A padding gives the 2 px above and below, and a matching negative margin takes it back, so the line never moves. Inside the ship's nav the ring prints in `sidebar-foreground`, so the nav holds no plum; the rail, the ground and the skip link keep `sidebar-ring`, because plum falls short of a ring's contrast on the ground. The pale ring stops at the frame and the ground: paper built beside them keeps plum, and `AppShellPanel` takes plum back, so paper built by hand directly on `AppShellGround` sets `--ring` to `--primary` itself. Inside a key block the ring prints in `first`, because the block sets `--ring` to `--first`.
- **Fields** (input, textarea, input group, the select trigger) own their focus. While the text control holds focus, or when the box is the control as the select trigger is, the box's 1 px edge becomes a 2 px edge drawn inside it (`outline: 2px solid var(--fx)` at `-2px`), and the caret takes the same ink; the base layer sets any other text control's caret to `--ring`. `--fx` is the ring's ink, so a field in a ship's nav or on a key block takes that surface's ring, or the error ink on an invalid field. The text control draws no outline, so the text never moves. An outline, unlike a box shadow, survives forced-colours mode.
- **A button inside a field box** (clear, reveal, a toggle) is a control: it draws its own 2 px ring inside itself and the box stays at 1 px. The input group matches the text control with `:has()`, never `:focus-within`, for this reason.
- **A control that covers its row** (a folded table's title link, a table's detail trigger) draws its ring on the cover, 2 px inside the row's edge: the target is the whole row, and a cell clips what leaves it.
- **The code patch's copy link** draws its ring 4 px inside itself (`--code-ring-offset: -4px`) in plum's dark value.
- A disabled field never takes focus.

### The current item

A current item in a nav is neutral, wherever it is drawn: the word, a 1 px edge and an 8 px square before the word, all in the `selected` role, with no fill. A nav drawn by hand reads the same role. The fleet rail's current cell is neutral too: no fill, a `sidebar-border` edge and its 8 px plum corner mark, the only plum on a cell's edge.

### Marks and icons

- **Marks** sit on a 16 x 16 grid: a key tile with a 1 px notch cut from each corner, a paper silhouette that names the ship, and one region of the silhouette in the ship's spot as a 1 px checker at 50 percent. The `-dark` drawing swaps tile and silhouette and moves the spot to its dark value; dark chrome and the fleet rail on the deep ground take it. The spot pops at rail and fleet-row sizes (32 to 48 px); at 16 px the mark reads by its silhouette. Superthread's own mark is the home mark, with plum as its spot.
- **Icons** are drawn as whole-pixel squares in the current colour on a 12 px grid: arrow, left, copy, check, chevron, search, close, trash, plus, more and brief (`Icon`). `more` and `brief` are superthread's own, drawn in `tokens/icons.json` beside the world's set. `brief` is a page of two lines: it marks a meeting's brief.
- **Status glyphs** are 14 px squares with the glyph knocked out: tick, i, pause, cross and dash (`StatusGlyph`). A field's error message leads with the bang glyph (`FieldErrorGlyph`).
- **State words** print an on or off fact as a word beside an 8 px square in the word's ink (`StateWord`): filled and in foreground while it's on, empty and muted while it's off. The square is decoration and the word is the ship's own; given none, it reads `On` or `Off`.
- **Source marks** are third-party marks on a notched 16 x 16 tile in the first ink, with the drawing knocked out (`SourceMark`).

**The Square Rule.** Nothing is rounded: no item carries a literal radius, and every radius token is 0.

**The One Frame Rule.** A focused field shows one frame, its own edge thickened inside the box. A ring outside a field reads as a second frame and its gap as a third.

**The One Ink Mark Rule.** A third-party mark prints in one ink, never in its owner's colours and never a spot. A ship prints a real mark only where it names one, and every other source takes a pixel or letter drawing on the same 16 cells. The frame is `source-mark`; the drawings stay in the ship.

## Components

Every `@mk` item is a branded skin on base-nova, shadcn's Base UI style: shadcn's API, exports and `data-slot` attributes stay, and the craft lives in the classes. Each brand item's root carries `data-mk="<item>"`. Install with `bunx --bun shadcn@latest add @mk/<item>`; `shadcn init` with the registry's `init` item sets an app up with the style, the tokens, `utils` and the button. Brand items carry the system's rules; pass items (`card`, `collapsible`, `label`, `separator`, `sheet`, `tooltip`, `use-mobile`) are base-nova on the tokens, plus the few rules upstream leaves out, such as the turn of collapsible's chevron. Each brand item carries at most one texture detail:

| detail    | utility            | item                                                                             | what prints                                                                                 |
| --------- | ------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| contact   | `texture-contact`  | select list, toast, dialog, dropdown menu, combobox, alert dialog, sonner, paper | light only: the contact shadow as a 50 percent screen                                       |
| mixed     | `texture-mixed`    | checkbox                                                                         | a 12 px foreground square at 50 percent inside the box's foreground edge                    |
| tab hover | `texture-tabhover` | tabs                                                                             | a 2 px foreground bar at 50 percent, previewing the current bar                             |
| row edge  | `texture-rowedge`  | table                                                                            | a 4 px foreground strip at 50 percent beside the row under the pointer; solid when selected |
| disabled  | `texture-disabled` | button, input, textarea, input group                                             | the 1 px edge in the input ink at 50 percent; the fill stays flat, the label plain          |
| loading   | `texture-skeleton` | skeleton                                                                         | the first ink at 18.75 percent on whole-pixel bars                                          |

### Buttons

Square, one chromatic ink, quick to answer.

- **Shape:** square corners (0px), a 1 px edge; 40 px tall with 18 px sides at the default size (24, 32 and 48 px for `xs`, `sm` and `lg`, and square icon sizes), Supreme 500 at the UI or instrument step, wherever it lands, so a reading container's face stays outside it. At 600 px and below every size keeps its box and takes the pointer through a 44 px hit area.
- **Primary:** plum fill and edge under the stock label; hover and press take `primary-hover` and `primary-press`, and press adds a 1 px key inset. Off paper the fill would print pale pink, so the button prints as the outline. Off paper means inside a dark scope: every surface of a dark page, and the frame on any page. On a light page a panel is paper, so the button fills.
- **Secondary / Outline / Ghost:** secondary is key 12 with key words; outline draws its edge in the current colour; ghost has no edge. Their hovers and presses come from the `secondary-*` and `control-*` roles, or `raised-*` on a raised layer.
- **Destructive:** the key ink with the trash glyph before its word (the trash alone on an icon button). Off paper it prints as the outline, so it never outranks the primary action beside it.
- **Key:** the first ink under the stock label, with no glyph, for an action that leaves the app or any strong action where plum isn't the fill. It keeps its fill off paper. Its hover and press are destructive's.
- **Link:** foreground words that underline on hover, 4 px below the baseline, as every chrome link with no box does: a row title, a door. The link variant keeps its size's height and drops its inline padding, so its word lines up with the text beside it. A nav item has a box, so it hovers with its fill. A link in running text keeps a 1 px underline at rest, and inside a working panel the base layer prints any anchor no item owns that way. `link-quiet` is the one second form, a muted word that turns foreground on hover at the same offset. An override never makes a third.
- **Disabled:** a faint fill, the disabled label, no pointer, and the edge screened back to 50 percent.
- **Focus:** the base layer's 2 px plum ring at 2 px. Only the fill, edge and label transition, so the ring snaps on.
- **Enter:** `ignoreEnter` stops Enter on keydown, before the app's handler and the click it would fire. It's opt in, for a button that sends, and it never goes on a link. Enter in a field clicks a form's submit button with no keydown on the button, so a button that sends stays `type="button"`.

**The Two Links Rule.** A link prints in foreground, with a 1 px underline at rest in running text and on hover in chrome. `link-quiet` is the one second form.

### Badges

- **Style:** 30 px tall, square, a 1 px edge, 11 px sides, Supreme 500 at 13 px wherever it lands. `size="sm"` is 24 px, the height of an `xs` button, with 8 px sides, for a status in a row's aside. A long badge wraps inside its parent's width and grows downward from that height, and it breaks a word only as a last resort, so a wrapper that can shrink stops at its longest word; a table cell's no-wrap holds it to one line. shadcn's variants (default, secondary, destructive, outline, ghost, link) keep their meaning on the role inks, and the default and link print in foreground.
- **Status:** `variant="done" | "running" | "waiting" | "failed" | "queued"` prints the glyph square before the word, and the state's name when given no word. Failed is solid, its glyph in the label ink.

### Fields

- **Style:** input, textarea and the select trigger are 40 px boxes, 44 px at 600 px and below (the textarea grows from three lines) with a 1 px `input` edge on the stock, 12 px sides, Supreme at 14 px. The input group is one box holding a text control with addons and buttons beside it; its controls carry no box of their own.
- **Text on a phone:** at 600 px and below every control that takes text sets at 16 px: the input, the textarea and its code kind, the select trigger, the native select in both forms, the input group's input and textarea, the combobox's input and chips input, and the command input. iOS Safari zooms the page in on a focused text control under 16 px and leaves it zoomed, so 16 px keeps the page at its own scale. A textarea sets 16 on 24 there and still opens three lines tall, and the code kind five. Addons, labels and options keep their own steps, and a hand-built field takes 16 px too.
- **One row, one height:** controls side by side share a height, so a button or toggle beside a field stays at the 40 px default. `sm` is for a control inside a field and for a row of nothing but `sm` controls. At 600 px and below a `sm` field is 44 px too, and a joined `ButtonGroup` holding a field takes 44 px across every child.
- **Focus:** the box's edge becomes 2 px inside it in `--fx`, and the caret follows (see Shapes).
- **Error / Disabled:** `aria-invalid` turns the edge and `--fx` to the error ink, and the error message leads with the bang glyph. Disabled prints a faint fill, the disabled label and the edge screened back to 50 percent; a disabled button inside an input group screens itself, never the box.
- **Code:** `kind="code"` on a textarea is the form for json and keys: Fragment Mono at the instrument step, and at 16 on 24 on a phone like every field, five lines tall at either size. A long line wraps anywhere, so nothing scrolls sideways, and spellcheck, autocorrect, autocapitalize and autocomplete stay off, so a key stays what was typed.

### Select

The trigger is a field whose box is the control. The list is a raised layer on the leaf lift with the contact edge, 6 px below the trigger; it scrolls inside the popup so the popup never clips its screen. The option under the pointer or the keys takes the raised hover fill, keyboard focus draws the 2 px ring inside the option, the chosen option keeps its check over the same fill, and group labels set at the meta step. Option rows are 36 px, 44 px on a phone.

### Checkbox

An 18 px square with the input edge, and a control: its focus ring sits 2 px outside it, and its hit area reaches 44 px at any width. On a phone a field row or a label holding one is 44 px tall, so a stack keeps each hit area whole. Checked fills it with foreground under a stock check; mixed (some, not all) keeps the stock fill inside a foreground edge and prints its 12 px square at 50 percent.

### Tabs

The default list draws its own 1 px rule; the line list leaves the rule to the page. A tab is 44 px at 600 px and below. The current tab is solid: its word and a 2 px bar that covers the rule, both in foreground. A tab that is not current previews that bar at 50 percent on hover.

### Table

Rows are 48 px (56 on a board) plus a 1 px rule, and the rules sit on the cells. Every first cell takes 16 px of left padding, where the row edge prints. Hover fills no row; a selected row takes the control hover fill and a solid strip. Ids and numbers set in mono, so every figure holds its column, and numbers align right. A head is a word: it sets in Supreme at the instrument step, in the muted ink, over its column's alignment. A wide table scrolls sideways inside its own container, with no fade at the cut edge.

`fold` is the full-bleed form, for a table that is a panel's main content. It reaches the panel's edges through `--spacing-panel-inset` and answers to its own width, so it needs no panel to measure. Above 776 px, the panel's 680 px of measure and its inset, it is a table of fixed columns: the first and last cells keep the panel's inset, every cell prints muted at the instrument step, a long word ends in an ellipsis, and every cell after the first starts 4 px in, so a control's focus ring stays inside the cell that clips it. Below that each row folds into a 64 px grid of two lines at the panel's inset, and a long word breaks anywhere, so nothing scrolls sideways. `fold` on a cell places it in `lead`, `title`, `aside`, `meta` or `note`, and a cell with no place takes a line of its own. The lead column is 72 px, or the table's `--fold-lead` for shorter words. The rule moves from the cells to the row, and a head leaves the screen and stays with a screen reader. Display changes strip a table's meaning in some browsers, so a folding table sets its own roles. `flag` on a cell lifts a fact that is still open to foreground, and a receding row takes it back to muted. `scope="row"` makes a cell its row's head, printed as any other cell, row edge included. A caption closes the table in both forms.

### Progress

A 12 px track with a 1 px edge holds an 8 px fill at a 1 px inset: flat foreground whose leading 24 px is the ramp. A finished bar prints solid. The label and value read below it at 13/20, the value in mono, and the width travels at 240 ms on the brand ease.

### Skeleton

Loading rows: 12 px whole-pixel bars, square and still, in the first ink at 18.75 percent.

### Dialog

A square sheet on the popover fill with a 1 px edge, at most 440 px wide, padded 28 px (24 at the foot), on the sheet lift with the contact edge. Its centring offsets round to whole pixels, so its edges and screen land on the pixel grid at 1x and 2x. The title sets at the subtitle step, and a link in the description prints in the foreground ink, underlined; the close control is a small ghost button with the close glyph, labelled "Close". The scrim beneath has no blur. It fades in and out on its keyframes at the quick duration.

### Toast

Base UI toasts on the popover fill, on the leaf lift with the contact edge. Each kind prints its 14 px status glyph in its own ink: tick for success, i for info and loading, pause for warning, cross for error. The title sets at 14 px Supreme 500 over a 13 px muted description; an action row sits 14 px under the text with 8 px between its buttons, and `ToastList` takes an `actions` slot for more than one. Behind the front toast, each toast peeks 12 px further from the stack's edge per place, moved by whole pixels and never scaled, so every contact screen keeps its 1 px cells. The viewport names itself "Notifications". The stack sits at the bottom right of the window, where a swipe down or right dismisses a toast. On a phone it drops from the top, 12 px inside the window's edges and in line with the panel, and a swipe up or right dismisses a toast: the foot of a phone's page holds the thumb and the page's last action, such as a `send-bar`, and the frame scrolls with the page, so nothing sticks at the top for a toast to cover.

### Sheet and tooltip

Pass items, and the only motion outside the brand tokens: each keeps base-nova's own. The sheet slides in at 200 ms ease-in-out over a scrim that fades at 150 ms, on the sheet lift with no contact screen. The tooltip prints inverted, in the stock on the first ink, with an arrow cut from a rotated square, and zooms and fades at tw-animate's defaults. Both take `portalProps`, as the dialog, select and toast do, so a layer can render into a container that holds a page's mode.

### Sidebar

The ship's nav, on the deep ground. Everything that prints on the ground (status glyphs, badges, buttons, skeletons, rules) takes the dark palette in both modes, while the ground keeps the page's mode. A nav item is 34 px tall, the 32 px row inside its 1 px edge, and 44 px in a stack on a phone; its hover is paper 5 over the ground, and the current item prints in `selected`, with its 8 px square before the word and no fill. Keyboard focus prints a neutral ring. Below 768 px, `use-mobile`'s breakpoint, it opens as a sheet.

**The Quiet Count Rule.** A count in a nav never asks for attention. Only decisions waiting may print as a backlog, and a library's item counts stay muted reference.

### Fleet rail (signature)

The column of ship marks down the left of every ship surface, on the deep ground: home, the ships, then the mode cell, each ship a 32 px mark in a reversed cell. `lib/fleet` lists soliton and hyperspeed too, but with `rail: false`: their marks serve other places and have no cell here. Hover or focus inverts the cell, swaps in the light mark and slides a joined tab out from it at the quick duration, the ship's name over its one-line descriptor; with reduced motion the tab appears in place. The current ship's cell is neutral, with a `sidebar-border` edge and its 8 px plum corner mark. The mode cell is the fleet's one light and dark toggle, so a ship adds no mode control of its own. Above 900 px the rail and `sidebar` stick to the top of the window while the panel scrolls. At 900 px and below the rail is a 48 px bar above the panel that scrolls with the page, and from the fourth cell on the bar's tab hangs right so it stays on screen. The consumer passes `current`, and optionally the `hrefs`, the ship's `sidebar` and a `markBase`. A ship the `hrefs` leave out links to its fleet url, and home to superthread's; a ship with no url, or an href of `null`, prints as a disabled cell (`aria-disabled`), its mark at half opacity unless it is the current ship. The rail's first child is the skip link, `Skip to content` to `#main`, off the page until focus lands on it; `AppShellGround` is its target when it renders `main`, and `skipLink={false}` leaves it out of a rail embedded in a page that owns its own.

### Card, label and separator

Pass items: base-nova's card, label and separator on the tokens, square and ruled like the rest.

### Paper

The one white block on a page, for the thing the page is there for. It is a `.light` island on the card fill, so everything on it reads the light roles. On a dark page the one plum fill can print here, the focus ring takes the deep value and a title prints in key. Its padding is 24 px, and 16 px at 600 px and below, level with the working panel's. A list or menu opened from it portals to `<body>` and takes the document's mode; pass `portalProps` with the paper as its container to hold it light.

**The One Paper Rule.** A page prints one paper, and it stays white in every theme: it never reverses on a dark page. On a dark panel the white is its edge, so it prints flat. On a light panel, white on white, it lifts by the slip rake and the contact edge. A `send-bar` on a phone runs to the panel's edges and has no room to lift, so on a light page it rules its top edge. A paper that hangs into the panel's margins, as a `job-sheet` does and a `ReaderPaper` does in a panel, shows no top or left edge by its lift alone, so on a light page it draws its 1 px edge in `border`, inside its box.

### Fit title

A title that fits by measurement. `FitTitle` sets its words in an unseen ruler across its box and prints at the first step on its ladder (`hero`, `headline`, `section`, `long`) that holds the whole title with no word broken, so the words and the width pick the step and no count of characters does. A ladder's top step of hero or display needs a full panel's 784 px, so anything narrower starts one step down: a title at `headline`, where the compact step comes from the box and never from `type-hero`'s phone step, and clear's claim, whose ladder starts at `display`, at `hero`. A ladder of one step keeps it at any width. Only the last step may break a word, and only a word too long for the line (`overflow-wrap: anywhere`). A title that doesn't fit whole at the last step cuts at the last word that fits, with an ellipsis, measured at the width it prints; a screen reader and the tooltip keep every word. Touch has no hover, so a title that can cut takes `href` or `link` to the page that prints it whole. That link is chrome: it underlines on hover and reaches 44 px on a phone. The box takes its height from its slot or from `lines`, and `steps` gives it a shorter ladder, as a page header's `["section", "long"]` does. It fits again when its box changes size or a face arrives. A server prints the first step that holds at every width, clipped to its box.

### Inline answers

A suggestion that takes correction where it stands. `Wrong?` sits after the line, a muted instrument word underlined at rest, so it never competes with the page's primary. Pressing it swaps the line for plain answers in the same slot, and it stays as the lead-in that closes them, at the ui step with no underline. The slot belongs to the parent, so nothing else on the page moves. An answer is a word in running text, foreground and underlined at rest. Choosing one closes the answers and hands focus back to `Wrong?`, as Escape does, unless its `onClick` prevents default. The answers can land under the pointer, and `Wrong?` can when an answer closes the row, so the second click of a double click counts for nothing on either. `InlineAnswersAsk` asks one more question in the slot: its word stays as a lead-in, and its own answers follow the arrow, whole, on the row or the row below. A group wider than the row wraps inside itself, with the arrow leading its first row, so no answer runs past the slot. On a phone each answer is a 44 px box, and a second row sits a whole target below the first, so no two targets overlap; the row keeps the line's first row, and its second row reaches past the slot. In a job sheet that second row takes the changed line's room, so the line steps out of sight and out of the pointer's way while the answers are open, and a screen reader still hears it; a third row would reach the actions, so a phone's answers keep to two rows. Key it to the suggestion, so a new one starts closed.

### Onward

The way onward from a page. `Onward` is a foreground link at the ui step with the arrow after its word, or with `back` the left arrow before it. It underlines on hover, 4 px below the baseline, and reaches 44 px on a phone through its hit area. `Door` is one line of words with an arrow, 40 px tall and 44 px at 600 px and below. Only its words underline, and they truncate before they wrap. A door carries no number.

### Source line

What a page was written from. `SourceLine` is a wrapping row at the instrument step in muted ink: its label, the sources in the order they're cited, and with `end` what closes the line, in mono at its far side. A source with an address prints as a link does in running text, in foreground and underlined at rest, because a citation has to read as something you can open. A source with no address prints as a plain name. On a phone each link is its own 44 px box and the lines close up, so no two reaches overlap, and `end` joins the words in the interface's face.

### Source mark

The frame a third-party mark prints in. `SourceMark` knocks a drawing out of a notched 16-cell tile in the first ink, so the surface shows through it and one ink prints the whole mark. It is 96 px, and 80 px at 600 px and below, which keeps every cell on whole pixels. `d` and `hover` are the drawing's two frames, in whole cells that never overlap and stay inside the tile. The second frame cuts in with no transition while the pointer or the focus is on the mark or in a linked tile, and `held` keeps it up for a moment that settles on it. The words beside it carry its meaning, so it stays hidden from readers unless it's labelled.

### Switch

A square track with the input edge on the stock and an input-ink square inside it. On, the track fills with foreground and the square crosses to the right in the stock ink, on the quick duration; hover overprints the fill. The track is a control, with the outside ring and a 44 px hit area. Disabled, the track and its square take the disabled ink on faint stock. The world rejected a screened track: on must read as settled.

### Radio group

An 18 px stock square with the input edge, an outside control ring and a 44 px hit area. Chosen, a foreground edge encloses an 8 px foreground square; disabled, the edge and square take the disabled ink on faint stock. The grid leaves 12 px between choices, and on a phone 26 px between bare radios, so each hit area stays whole; a row with a label takes the checkbox's 44 px.

### Slider

An 8 px ruled stock track holds a flat foreground range, with no screen. The 16 px square thumbs carry a 44 px hit area, keep their outside control ring when the range input takes keyboard focus, and take the control hover fill on hover or drag. Vertical tracks mirror the same dimensions; disabled tracks and thumbs use the disabled edge and range ink.

### Toggle

The button's 40 px height, with 32 and 48 px sizes, Supreme 500 at 14 px, and an outside control ring. Default rests without a visible edge; outline draws the input edge. Pressed prints a foreground edge and a tick after the words, on no fill. The tick keeps its space at rest, so the words don't move. An icon toggle is a 32, 40 or 48 px square with no tick: its foreground edge says pressed. Only fill, edge and label transition, at the instant duration.

### Toggle group

Joined by default at spacing 0, with neighbouring 1 px edges overlapping. The pressed item rises so all four foreground edges show and draws the toggle's tick, and joined keyboard focus sits inside the item. Both rise inside the group's own stack, so neither climbs over a layer. Positive spacing separates the controls and restores the outside ring; vertical groups share horizontal edges instead. On a phone a joined item grows to 44 px along the group, so its hit area stays its own.

### Button group

Actions join on shared 1 px edges, horizontally or vertically, and the focused child rises above its neighbours. On a phone a joined button grows to 44 px along the group, so its hit area stays its own. The text addon is a 40 px secondary-stock box with an input edge and muted UI words. A separator stretches in the input ink.

### Kbd

A 20 px keycap, at least 20 px wide, with a quiet edge on muted stock. Keys set in Fragment Mono at 11 px without caps or tracking. Inside a tooltip they take the inverted stock ink, with an opaque foreground fill and a muted edge; groups leave 4 px between keys. A keycap sits beside a control or in a tooltip, never inside a button.

### Field

Fieldsets keep their upstream parts and orientation variants. Legends set in mono caps, labels and titles at the UI step, and descriptions at the instrument step. Invalid labels take the error ink, disabled labels the disabled ink. Links in a description print in foreground and keep their underline at rest. A checked choice card takes a foreground edge, with no fill and 16 px padding. Every error message leads with the bang square, including each line of a list; separators carry an instrument label over a 1 px rule, on the fill beneath them.

### Native select

The native select is a flat 40 px field box, or 32 px at the small size, and 44 px at either size at 600 px and below, with the input edge and the same inside focus edge as the select trigger. Invalid changes the edge and focus ink together; disabled uses the faint fill and disabled label. A pixel chevron sits at the right without taking pointer input, and options keep native platform semantics. The quiet form sets a scope beside a list: a muted word and its chevron with no box, right-aligned, 44 px at every width and size. The word turns foreground on hover, and keyboard focus draws the same 2 px edge inside its 44 px; that box hangs 4 px past the column, so the chevron ends on the column's edge and the edge clears it. Disabled prints the word and the chevron in the disabled ink.

### Accordion

Rows run between full-width 1 px rules. The 48 px trigger keeps its focus ring inside and turns one pixel chevron on the quick duration. The panel's measured height travels on the same duration and brand ease; its muted UI copy keeps 16 px below it, with links in foreground that keep their underline at rest.

### Collapsible

A pass item: base-nova's single disclosure, whose trigger the caller supplies, usually an outline button. A chevron at the trigger's end, marked `data-icon="inline-end"`, turns to point up while the panel is open, on the quick duration and brand ease, as the accordion's does. A glyph before the words stays put.

### Breadcrumb

A wrapping path at the instrument step, with `link-quiet` links that take the control ring on keyboard focus. The current page prints in foreground ink. Right-facing pixel chevrons separate the items, and a 20 px square holds the more glyph for an omitted stretch.

### Resizable

A 1 px rule separates full-size panels, with an invisible 8 px hit area; hover and drag turn the rule foreground. With a handle, a 6 by 16 px grip holds two whole-pixel lines and draws the focus ring inside its box. Without a grip the ring has zero offset around the rule, which has no room for an inside ring. Vertical groups mirror the layout; the installed v4 primitive supplies the hover, active and disabled states.

### Dropdown menu

The menu and its submenus are leaf lists with the contact edge, 6 px from their triggers. Only the inner list scrolls. Rows are 36 px tall, 44 px on a phone, highlight in the raised hover fill and draw keyboard focus inside; destructive stays in the key ink. Checks and 6 px foreground squares occupy the left indicator column. Group labels and mono shortcuts keep the list hierarchy.

### Combobox

The input is an input group whose field box owns focus; trigger and clear keep their own inside control rings. The popup takes the select's leaf lift and contact edge, with the chosen option on the raised hover fill, read from aria-selected, and the check at the end. Its rows are the select's. Multiple values print as 24 px secondary chips with named 16 px ghost remove controls; the chips box thickens only while its text control holds focus.

### Command

The cmdk surface stays flat, with a 40 px input group, 44 px on a phone, and a scroll list of 36 px rows, 44 px on a phone. cmdk's selected state means the pointer or keys position, so it takes the raised hover fill and no chosen state. Group headings use the meta step and shortcuts use Fragment Mono. The palette uses the dialog's sheet and contact edge, with its accessible title and description inside it.

### Alert dialog

The confirmation is a whole-pixel centred sheet on the popover fill, with a 1 px edge, 28 px padding, the sheet lift and its contact edge. Default width stops at 440 px; small keeps the compact 320 px width. The title uses the subtitle step, media sits in a 40 px secondary square, and house buttons align right 24 px below the explanation and wrap to stay on the sheet. A link in the explanation prints in the foreground ink, underlined. The plain scrim and sheet fade at the quick duration.

Focus opens on cancel, so a stray Enter keeps what the sheet asks about. The action prints through the button: plum on paper, the outline on a dark sheet. An action that leaves the app takes `key`. Destructive keeps the trash glyph and the word: key ink on paper, the outline on a dark sheet.

### Sonner

Sonner's toast API prints unstyled on the toast's popover fill, 1 px edge and leaf lift with the contact edge, padded 16 px. Every kind uses its 14 px status glyph, including a static i for loading. Titles use UI medium over muted instrument descriptions; actions and cancels take the small default and outline button looks with flat edges. The close button is a 24 px square that reaches 44 px through a hit area on a phone. The stack expands by default so toasts never scale. `position` places it above 600 px, at the bottom right by default. On a phone it takes the toast's place whatever `position` says: it drops from the top, 12 px inside the window's edges, and a swipe up or right dismisses a toast. A wrapper carries data-slot and data-mk because sonner drops arbitrary attributes; the viewport label is "Notifications".

### Compositions

Blocks (`registry:block`) are the patterns the fleet's apps repeat, built only from the items above. Each installs one file at `components/superthread/blocks/<name>.tsx`, carries `data-mk="<block>"` on its roots, or on its first own element when an item is its root, and owns its layout and semantics, not the app's data, routing or copy. Blocks add no texture detail of their own: their lifts, edges and states come from the items inside them. Each block's meta names the apps it serves.

| block              | parts                                                                                                                                                                                                                                                                                                                                                                   | what it settles                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| app-shell          | `AppShell`, `AppShellNav`, `AppShellNavItem`, `AppShellNavTier`, `AppShellGround`, `AppShellPanel`, `AppShellPanelFoot`, `AppShellPageFoot`                                                                                                                                                                                                                             | the fleet rail with the ship's own nav, the deep ground as `#main` and the working panel on the sheet lift; below 900 px the nav wraps into a row of 32 px links on a 44 px pitch, each with a hit area; `foot` on the nav opts into a full-height column with a 37 px slot at its bottom, which keeps its place while empty and yields below 900 px; the slot prints one line, only when something needs the reader, and `AppShellPageFoot` prints the same words under the panel where the slot yields, so a ship passes both the same line or neither; `AppShellPanelFoot` closes the panel with a full-bleed row of links under a rule, 44 px boxes on a phone; `AppShellNavTier` is the nav's quiet second tier, muted words under a rule with the current one in `selected`, and its items join the row below 900 px; `overflow` on the nav, the words that name that tier, puts it behind a `...` at the row's end at 600 px and below, a native popover of 44 px rows that keeps the frame's dark scope, prints `selected` while the current page sits behind it, and holds the row on one line down to 360 px                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| page-header        | `PageHeader`, `PageHeaderBack`, `PageHeaderTitle`, `PageHeaderMeta`, `PageHeaderActions`, `PageHeaderDescription`                                                                                                                                                                                                                                                       | the title at the section step in the first ink (hero on `size="page"`), a way back, live meta, actions at the end and a lede on a line of its own, on the reading measure; no line above the title                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| section-header     | `Section`, `SectionHeader`, `SectionTitle`, `SectionCount`, `SectionAction`                                                                                                                                                                                                                                                                                             | a section named by its title over a foreground rule, a live count and a `link-quiet` way onward; 48 px between sections; `quiet` drops the rule for a head 4 px over its content, its title at the subtitle step in foreground or in muted instrument                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| collection-toolbar | `CollectionToolbar`, `ToolbarGroup`, `ToolbarSpacer`, `FilterChip`, `ToolbarCount`, `ViewSwitch`                                                                                                                                                                                                                                                                        | labelled control groups that wrap, the active filter in a foreground edge with no fill and its own clear control, a live "n of m" count and a one-pressed view switch                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| list-rows          | `ListRows`, `ListRow`, `ListRowLead`, `ListRowTitle`, `ListRowTime`, `ListRowKind`, `ListRowWhen`, `ListRowAside`, `ListRowMeta`, `ListRowActions`, `PlainRows`, `PlainRow`, `PlainRowTick`, `PlainRowTitle`, `PlainRowActions`                                                                                                                                         | ruled rows at the board measure; a lead, a title that may link, a mono aside that also holds a small status badge, and a meta line of context that prints the `·` between its pieces, never at the end of a wrapped line, and holds no status; the aside drops under the title at 600 px; a `closed` row stays listed with its title muted and struck through; a `receding` row is still live and fading, so its title prints muted with no strike, as a table's does; `kind="id"` sets a title in mono; `ListRowActions` takes no room with nothing in it, and `variant="markers"` holds a muted line of facts from the row's start; `variant="day"` sets a row on one 44 px line with no rule, in columns that hold across rows: a mono time, the title on one line, its kind as a muted word or a link, and a time or one small control at the end; on a phone the title keeps half the row and the kind gives way first. Plain rows read as words: no rules and no padding, the whole row one link, the title on one line at weight 400 that cuts, then `ListRowKind` and `ListRowWhen` in 80 and 128 px columns, with an absent column taking no space and an empty `ListRowWhen` holding its own. `variant` sets 40 px, 36 px for `nested`, or 48 px for `ruled`, whose rule bleeds to the panel's edges; every form is 56 px at 600 px, the title over `kind · when` with when in sans, and `clamp` lets a list's titles take two lines there, each row growing to hold them. A tick hangs in the gutter and takes the right edge on a phone; actions sit above the link and take their own line on a phone |
| jump-line          | `JumpLine`, `JumpLineLink`                                                                                                                                                                                                                                                                                                                                              | a line of anchors to a long page's sections, named `On this page`; each name carries its count in muted mono and underlines alone; decorative dots belong to the items, so a left-out section takes its dot along; a name wider than the line wraps; at 600 px the dots go and each link holds 44 px                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| item-cards         | `ItemCards`, `ItemCard`, `ItemCardMedia`, `ItemCardId`, `ItemCardTitle`, `ItemCardWhen`, `ItemCardLede`, `ItemCardMeta`, `ItemCardActions`                                                                                                                                                                                                                              | small cards in an auto-filling grid; a linked title covers the card with one link, and corner actions stay their own controls; `variant="full"` takes the whole measure for a queue, with a heading in the display face, when it matters, a lede, a foot of pieces and actions above the link, and its ring outlines the whole card; `variant="decided"` collapses the same parts to one 48 px ruled line of title, word and date, or a 56 px row of two lines at 600 px and below, and a list of them reaches the panel's edges; a full list gives up its boxes for ruled rows inside the panel at 600 px and below; a list that mixes the two forms keeps its measure; `last` marks a list nothing follows in the panel, which at 600 px and below runs to the panel's foot; `tiles` on the list makes a full-bleed grid of ruled cells under one rule in foreground, four columns from 832 px of list, three from 624 px and two below, whose tiles print a 96 px mark, 80 px on a phone, a name, what it holds, its state and one action, level with the state in a cell of 220 px or more and on its own line in a narrower one, a 44 px target on a phone; a linked tile takes the faint fill and its mark's second frame; `paper` on a card prints the one tile on paper, first in the grid, which keeps its fill; `last` runs tiles to the panel's foot at every width and drops the closing rule                                                                                                                                                                                                          |
| data-table         | `DataTable`, `SortableHead`, `TableEmpty`, `TableTitle`, `TableDetail`, `TableDetailTrigger`, `TableDetailRow`, `TableSubRow`                                                                                                                                                                                                                                           | a named table in the table item's own scroll box, `aria-sort` on the sorted head and an empty row across every column; `TableTitle` is a row's name, plain until it links; in the table item's `fold` a `TableTitle` link covers its row and a sortable head stays on screen as one line of sort buttons; `TableDetail` holds a row's open state, `TableDetailTrigger` is the row's name as a button that covers the row with a chevron at its end, and `TableDetailRow` opens underneath, lined up with the title, and stays mounted while closed; `TableSubRow` hangs a 36 px sub-entry off the row above with a connector in the `rule` ink, which starts under the lead column, or at the title's edge with the words stepped in past it when `lead={false}`; no rule prints between a row and what hangs from it, and neither prints a row edge of its own; their words break anywhere; every control in a row a cover spans sits above the cover; a plain table that holds a trigger keeps every row's last cell clear of its chevron                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| states             | `LoadingState`, `FailedState`, `EmptyState`, `EmptyStateMedia`, `EmptyStateText`, `EmptyStateActions`, `ClearState`, `ClearStateTitle`, `ClearStateReason`, `ClearStateDoor`                                                                                                                                                                                            | loading as skeleton rows at the table measure, failure as an alert with the failed glyph and a retry, empty as words, an optional media slot and actions; clear stands where a job stood, after a complete read: a sentence through `fit-title` in the first ink, as large as its rows hold it from display down and filling its lines from the first, a reason and a door, no sheet. It holds the job sheet's rows, so the reason lands on the why and the door on the primary, and it keeps the height of the work that's gone in every band, so the panel's edge stays put                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| facts              | `Facts`, `Fact`, `FactLabel`, `FactValue`                                                                                                                                                                                                                                                                                                                               | labelled values, each label at the instrument step, as a two-column list or a ruled grid of two to four cells, one per line on a phone; numbers and ids in mono                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| form-section       | `FormSection`, `FormSectionHeader`, `FormSectionTitle`, `FormSectionDescription`, `FormSectionFields`, `FormSectionFooter`, `FormSectionStatus`                                                                                                                                                                                                                         | a form named by its heading, the field item's spacing and a ruled save row with a live status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| quick-add          | `QuickAdd`, `QuickAddNav`                                                                                                                                                                                                                                                                                                                                               | one named field and its add button; it trims, blocks a second add while one is pending, keeps the draft on failure and clears it on success; `QuickAddNav` is the quiet add in a ship's nav, a muted word above the nav's foot that opens a one-line field over itself, edge to edge with a button below 900 px, where Enter adds and stays open, `n` opens it away from text, and Escape closes it and hands focus back to where it was, or else to its trigger, never to the page's body                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| letter             | `Letter`, `LetterHead`, `LetterSubject`, `LetterKind`, `LetterBody`, `LetterTools`, `LetterActions`, `LetterSource`                                                                                                                                                                                                                                                     | a piece of writing read whole: a ruled box with no padding of its own, so a foot reaches both edges; a subject and kind on one row; the body at the reading measure, never clamped, and a plain string keeps its line breaks; a tools row where a leading ghost takes the text's edge and the source is a `link-quiet` way back; inside the working panel at 600 px and below it drops its side edges for the panel's width; `last` marks a letter nothing follows in the panel, which there runs to the panel's foot                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| send-bar           | `SendBar`, `SendBarTo`, `SendBarTitle`, `SendBarAddress`, `SendBarFacts`, `SendBarLabel`, `SendBarFact`, `SendBarFile`, `SendBarActions`, `SendBarButton`, `SendBarLink`, `SendBarNote`                                                                                                                                                                                 | the foot of a review, on paper and a key block: who it goes to with every address and file beside a 304 px action column, the send in key with `ignoreEnter`, never a submit button, and a note under it, or a handoff as a link; sent, the button drops its fill and keeps its place and width; it answers to its own width, so addresses drop below their names under 732 px and the action moves below the facts under 592 px                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| job-sheet          | `JobSheet`, `JobSheetCue`, `JobSheetTitle`, `JobSheetWhy`, `JobSheetChanged`, `JobSheetActions`, `JobSheetPrimary`, `JobSheetToggle`                                                                                                                                                                                                                                    | the one job on paper: a cue, a title through `fit-title`, why, one quiet line for what changed, and the actions, each in a row the grid holds, so a state that drops a part or a read that answers after the sheet prints moves nothing. Paper reaches past the panel by its own padding, so the words share the panel's left edge. The title and why rows hold 136 and 33 px at a full panel, 176 and 66 below it and 176 and 62 on a phone, so the sheet keeps one height and one y in each band. `reserve` holds the primary's width when its word changes, and on a phone the primary's words take two lines inside its 48 px. On a phone a toggle's words stay on one line at the instrument step while the primary keeps 84 px, and wrap only in a row too narrow for both; on a sheet under 360 px the toggle takes a 100 px column of two lines, and the primary the rest. `JobSheetWhy` holds `inline-answers` in its slot, and they leave its clip off; on a phone their second row takes the changed line's room while they're open                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| day-line           | `DayLine`, `DayLineHead`, `DayLineDate`, `DayLineNote`, `DayLineAllDay`, `DayLineSteps`, `DayLineStrip`, `DayLineFoot`, `DayLineAction`                                                                                                                                                                                                                                 | a day at true scale: the date and its ways on, then names over blocks, hourly ticks and a now mark; every state a calendar has prints on the block, whose aria label holds its whole meaning while the names are `aria-hidden`; on a narrow strip one name prints, the selected meeting's or else the next one's, and on a phone blocks aren't targets and the date is the 44 px way in; a fault's words and its one quiet action live in the foot under the strip, which holds its 24 px while it's empty                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| month-grid         | `MonthGrid`, `MonthGridEntry`                                                                                                                                                                                                                                                                                                                                           | a month as six weeks from a monday: a dot on days with content, today's edge, the open day's bar and mono figures, with an optional week column, two bounded steps and arrow keys that walk the links and turn the month; on a phone every cell stands 44 px tall                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| reader             | `Reader`, `ReaderLead`, `ReaderHead`, `ReaderLine`, `ReaderPaper`, `ReaderNext`, `ReaderNextText`, `ReaderRail`, `ReaderWide`, `ReaderBody`, `ReaderSection`, `ReaderSectionTitle`, `ReaderText`, `ReaderEnd`, `ReaderFoot`, `ReaderRaised`, `ReaderBlocks`, `ReaderBlock`, `ReaderBlockTitle`, `ReaderWho`, `ReaderPerson`, `ReaderOwed`, `ReaderOwedRow`, `ReaderGap` | a page of reading: a lead line, the next action on the page's one paper, a 248 px margin rail that answers to the reader's own width, sections, a closing line and the panel's foot, with a meeting brief's who, owed and raised blocks as parts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| notice             | `Notice`, `NoticeTitle`, `NoticeDescription`, `NoticeActions`                                                                                                                                                                                                                                                                                                           | a flat box on the page's fill where only the status glyph takes colour; a failure is an alert, anything else a status; `variant="quiet"` is one muted line, no box, no glyph and no state, always a status, which takes its line while it's empty and wraps on a phone, and `reserve` takes the longest words it can print, so a wrapped line holds its height while it's empty                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| search-palette     | `SearchPalette`, `SearchPaletteTrigger`, `SearchPaletteContent`                                                                                                                                                                                                                                                                                                         | one search over the app in the command dialog, opened by its trigger, which prints no keycap, the modified letter or slash away from text fields                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

### Rows

**The Row Status Rule.** A status on a row is a fact the row is about. It prints through `Badge`, and only where the list exists to show status, such as a run or board table. A personal list prints none, and a log prints results.

**The Result Word Rule.** A log prints how each entry ended as a plain word, with no badge: `Done`, `Needs you`, `Failed`, `Skipped` or `Paused`. Ink follows what is open: a result that still waits on someone prints in foreground through `flag`, and a closed one prints muted, so a failure a retry closed prints as quietly as done. A ship's word is its own: `Badge` prints a state's name only when given no word, so a ship hands it the word it uses.

**The Muted Label Rule.** A label prints as muted text, never as a badge.

**The Neutral Age Rule.** Age prints neutral and uncoloured: `since Friday`, from `@mk/time-words`. It never turns red or counts days past a date.

**The Vouched Number Rule.** A page prints no number the app can't vouch for: no estimated total, no finish time, no streak and no missed count.

**The Quiet Below Rule.** Below a `job-sheet`, nothing looks like work: plain rows and a door, no boxes.

### Timelines

A timeline prints time at true scale. `day-line` runs 08:00 to 18:00 and widens to the whole hours that hold the first start and the last end. It never widens for now, so nothing moves as the day goes by: outside the scale the now mark waits at the edge and still prints the real time. The mark takes a 1 px edge in `--surface`, the fill it sits on, so it holds against a block it crosses, in either mode and on the panel or the stock. A day gone by reads as spent all through, and a day to come as unspent, each with no mark.

**The Solid Event Rule.** On a timeline solid means an event and nothing else. There is no elapsed fill, and a loading timeline holds its height with nothing solid on the track.

A block's form says what it is. Solid is a meeting, dimmed once it's over. A 1 px outline is tentative, and its name says so, on a crowded strip too, where the name drops its clock and keeps the word. A dotted edge is a read that may be behind, and the foot says why and when it was last good. Two meetings that overlap stack at half height, earlier on top, and share one name. The selected block prints in the first ink. Two blocks that touch keep a 1 px seam. A brief prints as its word on a block with room and as the `brief` icon on a narrow block or a phone, and it stays while the meeting runs, since that's when it's read. It sits on the block's own face above the now mark, so the mark passes behind the word and never through it; an outline or a dotted block has no face, so there the word takes `--surface`. A plain date is an all-day event, which prints in the head and never on the track.

A fault has one home: the foot right under the strip, whichever calendar failed and whether or not the strip has blocks. It holds why the day can't be trusted and when it was last good, muted, with one quiet action such as `Try again` in foreground at the end. The foot holds its 24 px while it's empty, so a fault comes and goes without moving a thing, and its words are a status, so a screen reader hears them arrive. They truncate before the action does. A strip with nothing drawn leaves its band empty while the read is failing, so a failed read never reads as a clear day.

### Months

`month-grid` prints a month at a glance. It always prints six weeks from a monday, so a step never moves what sits under it. Figures print in mono, and a figure's ink says what its day holds and where it falls: foreground with something on it, muted when it's empty or sits in the month beside it, faint when it's both. A week's number prints as a day in the month does. A 4 px dot marks a day that holds something. Today prints a 1 px edge and the open day a 2 px bar along its foot, and a day that is both prints both. `weeks` adds the week column, with the year's calendar weeks, and a week in the list takes a dot and a link as a day does. Every date is plain, with no clock face, so the grid reads the same on the server and in any zone. `onMonthChange` prints the two steps. At `min` or `max` a step keeps its place and its focus, and prints a faint arrow. The links are one tab stop: left and right walk them in reading order and turn the month past either end, carrying on from that date, and up and down keep the column. When the month that opens has no link past that date, focus moves to its step, or to the month's nearest link if that step is closed. A step answers left and right too, so a month with no links still turns by key. `loading` holds the grid's shape and marks where a dot could land, so an unread month never reads as an empty one, and focus waits on the step until the days arrive. On a phone every cell stands 44 px tall. With the week column the grid hangs 9 px into each side of a panel, which makes eight cells 44 px wide at 390 px. A narrower phone gives up width, about 40 px at 360, and the cells never overlap.

### Reading

`reader` is a page of reading. Its lead line at the page step says what the page comes to, and `ReaderNext` holds the one next step on the page's one paper. `ReaderPaper` is that paper. In a panel it hangs 24 px into both margins, so its words keep the left edge of the page around it, and on a phone it runs the panel's whole width. There, on a light page, it draws its 1 px edge, as the One Paper Rule says. `ReaderNext` keeps its right edge on the reading column, 40 px from the rail.

The reader answers to its own width. With a rail and 640 px to spare, the lead and the 248 px rail share the top row 40 px apart, and the rest runs the whole width under them. Below that it's one column in source order. So an app writes the lead, the wide row, the body, the rail and the foot, a keyboard meets them in the order a phone prints them, and `ReaderFoot`, the panel's foot, stays last in the panel.

**The Closing Line Rule.** A reading page ends on one closing line in Erode italic at the lede step, in muted ink: `That's all for today.` It tells the reader the page is finished.

A meeting brief's blocks are the reader's parts, under the meeting's `ReaderPaper`. `ReaderRaised` puts one sentence on that paper at the lede step: the thing to raise before a meeting, or what was agreed after it. `ReaderBlocks` sets the small blocks two to a row at 640 px of their own width. In `ReaderWho` names, notes and sightings share their columns across the rows, a note wraps rather than cuts, and a name alone takes its row. `ReaderOwedRow` is one link whose words alone underline, or a plain line, and on a phone its date drops under the words in Supreme. `asWritten` turns a block's ink muted for what was written before the meeting, and every part in it takes that ink. `ReaderGap` prints what a block can't say where its first row would sit: `Not in the record`.

### Documents

Build documents from `@mk/doc` in plain HTML or `@mk/doc-react` in React. Both print the same sections with `styles/doc.css` on `@mk/tokens-plain`. Choose the opener archetype that fits the piece from the single table in [the document setup](../../skills/superthread-design/references/registry.md#documents): working sheet (`.sheet-head` / `DocSheetHead`), poster cover (`.opener-poster`), framed split (`.opener` / `.opener.opener-flip` / `DocOpener`), or banner broadsheet (`.opener-banner`).

- **Framed split and chapter plates**: `opener` (`DocOpener`) sets a stock-first framed split (`1.15fr` flat typography beside a `0.85fr` 4 px orthogonal `0°/90°` woven `@mk/plate` with vivid light breath, or bespoke woven artwork in `.opener-plate > img.opener-art`). Topbar, vertical split divider, bottom border and optional `.opener-index` contents bar all share a uniform `1px solid var(--border)` hairline, with no plum vertical divider and an 8 px plum square beside the mono kicker. Divide major acts sparingly (at most 2 to 4) with stock-first `chapter` (`DocChapter`) breaks: Unbounded title over a 40 x 2 px plum accent bar, mono caption and ref below, and a matching 4 px orthogonal woven plate on the right with a `1px solid var(--border)` left edge and no corner rectangle on the image. Use ruled `section-head` breaks for subsections.

For draft artifacts that invite review, include `notes-toggle` (`DocNotesToggle`) and `doc/notes.js`. Selecting text highlights it and opens a note popover; the slide-over drawer collects highlight and general notes and exports clean Markdown (clipboard with fallback textarea and `.md` download, safe in opaque-origin sandboxes).

Legacy `hero`, `slim-head` and `band` stay exported in `@mk/doc` and `@mk/doc-react` for existing documents, while new documents use `sheet-head`, `opener` and `chapter`.

- Use a meta line for the document's identity and date, a chip for one state, and a draft strip for a page-wide draft note. Contents link to sections with their counts.
- Put one defensible statement beside its reason in a claim. Use a stat row for figures with short labels, a table for comparable values, and a figure for a chart with type outside the drawing and a caption. Use before and after to compare two views.
- Use steps for ordered actions and rows for items with a status. A notice flags something the reader needs before acting. A timeline puts dated events in order. Decisions pair a question with a recommendation. Sources trace the claims, and a transcript records who said what and when.
- End with one closing line, then a footer that names the page and its maker.

### Time words

`@mk/time-words` puts time in the fleet's words, so every ship says it the same way: `sinceWords` (`today`, `since yesterday`, `since Friday`, `since 9 Oct`), `beforeWords` (`before 11:00`), `clockWords` (`09:30`), `dateWords` (`Tue 3 Nov`), `monthWords` (`November 2026`), `untilWords` (`48 min until standup`, `standup now`) and `scheduleWords` (`every day at 07:00`, `every Monday and Thursday at 07:15`). Clocks run on 24 hours, and a schedule set in another zone says so. A plain `2026-11-02` is a calendar date with no clock face, so the words count days and name the date: `before 2 Nov`, `3 days until standup`. A schedule with an empty list of days reads `never`. Each moment comes in as an argument, so a page renders the same words on the server and in the browser. The words state when, and never judge how long something took. `@mk/use-minute` hands a page the clock's whole minute and the reader's day from one shared timer that stops while the page is hidden, so a line of time words stays true and a read keyed on the day rolls over at midnight.

### Words

**The No Guilt Rule.** No word says someone is behind: overdue, late and missed print nowhere.

**The Confirm Rule.** A confirm's title names the action and its reach, its action repeats the verb, and its cancel stays plain: `Publish to everyone?`, `Publish`, `Cancel`.

**The Label Form Rule.** An aria label is a sentence-case verb plus the authored title, which keeps its casing: `Mark done: <title>`.

**The Plain Schedule Rule.** A schedule prints in plain words, `every day at 07:00` or `when mail arrives`: no cron, and a timezone only when it differs.

**The Plain Gap Rule.** A cue states the gap in plain words: `48 min until standup`, never `before standup`, which implies a deadline.

**The Proven Reason Rule.** A stated reason says only what the record proves, in one sentence of at most 80 characters.

**The One Sentence Rule.** A page prints one sentence saying what it is, only if that sentence changes what the reader does there.

### Behaviour

**The Still Click Rule.** A click never moves anything: slots stay reserved, a button holds its width when its word changes, a tick keeps its space, and a panel keeps its height when its content shortens.

**The Named Step Rule.** A button says what happens, and the primary names the step: `Open the mail`, `Read the draft`. `Start` prints only when there is no source to open.

**The One Primary Rule.** A page has one primary action.

**The Enter Rule.** Enter never sends. A button that sends takes `ignoreEnter` and stays `type="button"`, so a key held from the last field can't fire it, and Space is its keyboard path. A handoff is a link, and a link keeps Enter.

**The Page Key Rule.** A bare key answers only on the page: away from text, and outside a modal, a menu or a list that jumps by letter. Every one goes through `isPageKey` from `@mk/hotkey`, so a letter never lands in a field by surprise.

**The Complete Read Rule.** Clear prints only after a complete read. A failed or loading read isn't zero, and a stale read prints when it was last read.

**The Steady Target Rule.** A refresh never moves a target. A newer version prints a quiet line and never swaps the body, a re-rank waits behind one line, and nothing re-picks on focus, because the click that focuses can land on the button.

### Motion

Three durations on one ease. `--duration-instant` (120 ms) times hover and press colour on buttons, badges and tabs, and the select list's entry; `--duration-quick` (180 ms) times the rail's cell and tab, the sidebar's items and the dialog's fade; `--duration-travel` (240 ms) times anything that crosses the page: the progress width, the toast stack and the sidebar's collapse. Every brand transition uses `--ease-brand`, `cubic-bezier(0.22, 1, 0.36, 1)`: changes start fast and ease into place. Transitions name their properties (`transition-[color,background-color,border-color]`), so a focus ring snaps on instead of fading. Motion answers an action or an event. Framed document plates (`@mk/plate`) carry a slow drifting light breath, and site openers may animate one field; both pause offscreen or when the tab hides and print a still frame in reduced motion and print. The www sky occupies that slot on www. App screens print still. Under `prefers-reduced-motion: reduce` the three durations become 0 and every transition and animation 0.01 ms: states still change, at once.

## Do's and Don'ts

### Do:

- **Do** name roles and utilities, never values: `bg-primary`, `text-muted-foreground`, `border-input`, `type-<step>`, `shadow-<lift>`, `texture-<detail>`. The `.dark` class on `<html>` sets the mode.
- **Do** print every status with its glyph square and its word, through `Badge`'s status variants, `StatusGlyph` or `ToastIcon`. A log's result is a word alone.
- **Do** keep focus visible on everything focusable: the 2 px ring at 2 px for a control, flush to the sides of a link in running text, plum in the panel, neutral in the ship's nav and first ink in a key block, the 2 px inside edge in `--fx` for a field.
- **Do** lift a raised layer by its size, `shadow-leaf` for lists and toasts and `shadow-sheet` for dialogs and panels, and on the stock add `texture-contact` with its `--elevation-<lift>-rake`.
- **Do** transition named properties at a brand duration on `--ease-brand`, for example `transition-[color,background-color,border-color] duration-(--duration-instant) ease-(--ease-brand)`.
- **Do** run horizontal rules to both window edges.
- **Do** set ids, times, code and any figure that holds a column in Fragment Mono.
- **Do** put a ship's spot only in its mark and its chart series, and chart a series as its line screen.
- **Do** draw a missing icon on the pixel grid and add it to the glyph source.
- **Do** keep chrome and every served label in natural sentence case, with no em dashes.
- **Do** reserve the space a state will need, so a click or a refresh moves nothing.
- **Do** print texture as ordered cells. Keep type aligned and other surfaces flat. The weave's plum bloom is screened.

### Don't:

- **Don't** write a hex value, a `dark:` class or a literal radius in item or app code: the mode and the ink come from the tokens.
- **Don't** round a corner. Every radius is 0.
- **Don't** use `outline-none` or `outline-hidden`: in Tailwind 4 both hide the focus ring. The text control inside a field keeps `outline-0`, because its box draws the focus, and a control that covers its row keeps it too, because the cover draws the focus.
- **Don't** use `transition`, `transition-all` or `transition-colors`, or a duration with no property beside it: each fades the focus ring.
- **Don't** use a stock shadow (`shadow-md`, `shadow-lg`) or a backdrop blur.
- **Don't** print a screen behind words, numbers, data or code, or give a component a second texture detail.
- **Don't** grey a component out with dots: a disabled control screens its edge and nothing else.
- **Don't** set a screen moving on its own in app chrome, or add noise, a soft glow or misregistered type: only framed `@mk/plate` light breath, one site hero field, and a progress ramp moving with its fill animate.
- **Don't** colour a control with a ship spot or a status ink, or make a destructive action red: destructive is the key ink, or the outline off paper, with the trash glyph and the word.
- **Don't** print a spot or a status ink as a large flat field.
- **Don't** fade or screen the cut edge of a scrolling table.
- **Don't** take icons from an icon library; every icon and glyph is drawn in whole-pixel squares. A third-party mark prints in `SourceMark`.
- **Don't** draw a ring outside a field's box or a second frame around it.
- **Don't** print a plum fill off paper, or a second one in a viewport.
- **Don't** print a second paper on a page, or reverse one on a dark page.
- **Don't** restyle an item from outside: no `[data-slot]` rule and no look class at a call site. Margins, widths and grid placement stay composition.
- **Don't** widen the working panel or re-stick the frame at 900 px and below.
- **Don't** put a keycap inside a button.
