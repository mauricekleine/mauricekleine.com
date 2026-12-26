# Texture

Flat where you read, screened where you look. Framed imagery, openers, chapter breaks and video plates share one canonical screen: a **4 CSS px** orthogonal `0°/90°` interlocked woven halftone (first ink at `0°`, plum shifted half-period at `90°`, `vivid` light breath).

| Place             | What prints                                                      | How                                             |
| ----------------- | ---------------------------------------------------------------- | ----------------------------------------------- |
| Editorial covers  | Bespoke surrealist-cosmic artwork in a curated 4-ink mineral palette pressed through the woven halftone | `superthread-visuals/scripts/art.ts` and `scripts/weave.ts` |
| Live plates       | Framed split openers, chapter strips, portraits and video loops on the 4 px orthogonal woven screen | `@mk/plate`, `doc/plate.js` or `scripts/plate.ts` |
| Marks             | The ship's spot region at 50 percent                             | The mark SVGs                                   |
| Progress edge     | The fill's leading 24 px, from solid to stock                    | `texture-ramp` in `Progress`                    |
| Empty and loading | A light wedge of the first ink                                   | Plates; `Skeleton` for rows                     |

## The six component details

At most one per component. 50 percent, the half, is the in-between state (a hover previewing the solid current bar, a mixed checkbox, a disabled control); solid is the settled one.

| detail   | utility            | component                         | what prints                                                                                              |
| -------- | ------------------ | --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| contact  | `texture-contact`  | select list, toast, dialog, paper | light only: the contact shadow as a 50 percent screen, 3 px right of the layer and 2 px below it         |
| mixed    | `texture-mixed`    | checkbox                          | foreground at 50 percent inside the box's foreground edge                                                |
| tabhover | `texture-tabhover` | tabs                              | a 2 px foreground bar at 50 percent, previewing the current bar                                          |
| rowedge  | `texture-rowedge`  | table                             | a 4 px foreground strip at 50 percent at the left edge of the row under the pointer; solid when selected |
| disabled | `texture-disabled` | button and fields                 | the 1 px edge at 50 percent; the fill stays flat and the label plain                                     |
| skeleton | `texture-skeleton` | skeleton                          | the first ink at 18.75 percent on whole-pixel bars                                                       |

The items already carry their detail. A raised layer's screen is an edge, never a field, so no dots fall on the words past it.

## Levels

Component details, progress, the empty wedge and marks print from a 4 x 4 Bayer matrix at 1 CSS px per cell, in steps of 6.25 percent. 50 percent is 8 of its 16 cells (`--texture-b50`) and 18.75 percent is 3 (`--texture-b19`).

## Line screens

A chart series prints in its ship's spot with 1 px lines knocked out to the stock every 4 px, at the ship's own angle: 75 percent spot, 25 percent stock. Each ship's angle lives in [colour](colour.md#ship-spots) (from `packages/superthread/marks/fleet.json`). 0, 45, 90 and 135 are exact 1 px lines; 27, 63, 117 and 153 are 2:1 pixel steps. The legend swatch repeats the series' spot and line screen.

## Crop marks and plates

Set 10 px corner ticks 16 px outside a contained field. Drop the ticks when the plate meets the window edge.

Static site plates print two binary masks per mode at 2x. CSS sizes them at their native CSS width and height and crops them to fit the box. CSS inks the first and plum plates. The wedge prints an indexed image per mode. Build from `packages/superthread/texture/plates.json` with `packages/superthread/scripts/texture/build.py plates`. The site serves content-hashed files under `/texture/` and `texture/plates.sha256` records their pixel hashes.

## Proof plates (documents and visuals)

For document covers and editorial openers, generate bespoke surrealist-cosmic subject artwork in a curated 4-ink mineral palette and press it through the orthogonal `0°/90°` woven textile halftone (`superthread-visuals/scripts/art.ts` and `scripts/weave.ts`), keeping UI chrome flat and neutral while every piece carries its own colour temperature and silhouette.

For live animated site openers, flush-right chapter strips, monochrome portraits and video loops, use [@mk/plate](registry.md#plate) (or `scripts/plate.ts` in [superthread-visuals](../../superthread-visuals/SKILL.md) for PNG stills and MP4 loops). In light mode the drifting `light breath` (default `vivid`) opens dark halftone threads toward white paper and warms the `90°` plum plate. In dark mode white dots rest calmly on key stock (~48% max) and brighten upward as the light breath sweeps across, with `90°` dark plum printing cleanly over the lit pass. Motion pauses offscreen and in hidden tabs, and holds frame zero under reduced motion and in print.

- **With imagery:** pass a photograph or illustration through `src` (`data-plate-src`) or a child `<img>`. Flat reading stays beside the plate, separated by uniform 1 px `border` hairlines (no plum divider and no corner rectangle on the plate).
- **Without imagery:** skip plates on everyday working sheets (RFCs, audits, dossiers, specs) and use plain `sheet-head` + ruled `section-head` dividers. Reserve abstract `planes` (proportional column ratios) and `grid` (density matrix) for quiet secondary chapter strips, never as a default artifact opener, or supply a custom `draw` callback. Never repeat the same ratios, grid dimensions or seed twice in a document, and never use wavy lines, bouncing orbs or cut-plane horizons.

```html
<div class="chapter">
  <div class="chapter-inner">
    <div class="chapter-copy">
      <div>
        <h2 class="chapter-word">Findings</h2>
        <div class="chapter-bar" aria-hidden="true"></div>
      </div>
      <p class="chapter-cap"><span>What holds</span><span>03</span></p>
    </div>
    <div class="chapter-plate" data-mk="plate" data-plate="grid cols=6 rows=4 seed=19" aria-hidden="true"></div>
  </div>
</div>
```

## Legacy weave

`@mk/weave` remains in the registry for existing installs, but new documents and sites should not use dark island weaves or wavy orb heroes. Prefer `sheet-head` (plain stock) or framed `opener` and `chapter` sections with `@mk/plate`.

## Legacy field art

`@mk/field-art` (4 CSS px round-dot verb fields, key `45°` and plum `15°`) remains in the registry and in [superthread-visuals](../../superthread-visuals/SKILL.md#legacy-field-art) for existing installs. New openers, figures, decks and video plates use `@mk/plate` and `superthread-visuals/scripts/plate.ts`.

## What a screen never does

A screen never prints behind words, numbers, data or code: text, table cells, the board's rows or a control's label. The rest of the surface stays flat, which rules out:

- a component greyed out with dots
- noise or random dither
- a soft or blurred glow; the weave's bloom prints in dots
- misregistration on text
- screen motion outside the page's one live field and the progress fill
