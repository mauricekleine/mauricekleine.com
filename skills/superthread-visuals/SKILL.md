---
name: superthread-visuals
description: "Create Superthread editorial artwork and tonal plates: generate bespoke surrealist-cosmic illustrations with GEMINI_API_KEY, press any image through the 0/90-degree woven textile halftone screen (scripts/weave.ts and scripts/art.ts), or render 4 px 0/90-degree woven halftone stills, MP4 loops, and live @mk/plate canvases. Use whenever a Maurice-branded artifact, opener, essay, deck, video, or site needs framed imagery or tonal plates."
---

# Superthread visuals

Superthread separates **the press** (constant across every surface) from **the print** (distinct per piece):

- **Woven editorial prints (`scripts/weave.ts` and `scripts/art.ts`):** bespoke subject artwork pressed through an orthogonal **0°/90° warp-and-weft woven textile halftone** on warm linen stock (`#F6F0E3`) anchored to Superthread key ink (`#16181D`), with curated 4-ink mineral palettes so every artifact carries its own silhouette and colour temperature while reading unmistakably as one family.
- **Live woven plates (`@mk/plate` and `scripts/plate.ts`):** 4 CSS px orthogonal 0°/90° interlocked warp-and-weft woven halftone (key and plum threads interlocked in light; calm white dots with drifting `vivid` light breath and dark plum in dark) for live animated site openers, flush-right chapter breaks, portraits, and video loops.

## Art direction for bespoke prints

Every bespoke illustration lives in Superthread's space vocabulary (Orbit, Quanta, Constellation, Hyperspeed) viewed through serene, deadpan surrealist modernism:

- **Atmosphere and physics:** calm crisp daylight-and-twilight clarity, impossible quiet physics (suspended spheres, freestanding portals opening onto another sky, planetary horizons, nine-ring celestial cartography, tensioned hyperbolic membranes over mirror-still water), and zero visual drama.
- **Rendering:** painterly matte gouache / fine-art chiaroscuro where forms are carved strictly by light, shadow, and clean geometric edges. Never use black comic-book outlines, cartoon lineart, literal office/building clichés, people, text, borders, or baked-in AI dot patterns.
- **Negative space:** keep 50 to 60 percent of the composition as open atmospheric sky or calm horizon so the orthogonal textile weave can breathe.
- **Subject abstraction:** translate the piece's real core into an esoteric cosmic metaphor rather than illustrating it literally (e.g. equilibrium and judgment -> suspended spheres beside a monolith portal; a 9-lane roadmap -> nine harmonic planetary nodes along orbital rings; architectural tension -> hyperbolic sails over a reflecting pool).
- **Curated mineral palettes (`scripts/art.ts --list-palettes`):**
  - `plum-amber`: plum-aubergine twilight, sunset amber-gold, obsidian charcoal, warm cream (manifestos, flagship essays)
  - `orbit-cobalt`: Prussian and Orbit cobalt, brass ochre starlight, midnight indigo, ivory (Orbit, navigation, roadmaps)
  - `verdigris-sand`: verdigris pine teal, sandstone ochre gold, terracotta horizon ember, charcoal (audits, equilibrium, analysis)
  - `blush-ultramarine`: blush-coral dawn, cosmic ultramarine, muted olive-bronze, cream (briefs, convergence, client work)
  - `soliton-indigo`: nocturnal indigo, warm amber ochre, obsidian, pale mist (Soliton, infrastructure, systems)
  - `quanta-emerald`: botanical jade, limestone gold, charcoal, linen cream (Quanta, data, measurements)
  - `trisys-ochre`: burnt terracotta, midnight slate, charcoal, chalk ivory (Trisys, architecture, models)

## Generate and press woven prints

The scripts run with Bun and `ffmpeg` (zero npm dependencies).

```sh
# 1. Generate bespoke surrealist-cosmic artwork via GEMINI_API_KEY and press it into a lean WebP
GEMINI_API_KEY=... bun scripts/art.ts \
  --subject "Two suspended stone spheres balanced along a thin golden horizon axis beside an austere sandstone monolith portal over a still dark sea" \
  --palette verdigris-sand \
  --out cover.webp

# 2. Press any existing photograph, illustration, or rendered SVG through the woven textile halftone
bun scripts/weave.ts --src ./illustration.png --out ./cover.webp --width 1440 --height 810 --pitch 5.0 --seed 17

# 3. Emit an inline data URI for a self-contained HTML artifact
bun scripts/weave.ts --src ./illustration.png --out ./cover.webp --width 1200 --height 675 --pitch 5.0 --data-uri-out cover.uri
```

Key flags:
- `--pitch`: orthogonal weave thread spacing in pixels (default `5.0` at `1440 px` width; scale proportionally around `width / 290`).
- `--seed`: deterministic paper-tooth grain seed.
- `--width`, `--height`: target dimensions (center-cropped cleanly with Lanczos scaling).
- `--quality`: WebP quality (default `86`).
- `--model` (`art.ts`): Gemini image model (defaults to the model configured in `scripts/art.ts`; also supports other `:generateContent` or `imagen-*` models when enabled).
- `--raw-out` (`art.ts`): where to keep the unscreened painting (default `<out>.raw.png` beside the pressed print).

Place the pressed print inside any `@mk/doc` opener using `<img class="opener-art" src="data:image/webp;base64,..." alt="" />` inside `.opener-plate`, `.opener-poster-media`, or `.opener-banner-media`.

### Keep the unscreened painting

The woven print is the only image an artifact embeds, so the painting behind it survives only if you keep it. Keep the unscreened file from whichever tool generated it, and once the artifact is published, add it to the header artwork gallery (`superthread/header-artwork-raw`, https://artifacts.mauricekleine.com/superthread/header-artwork-raw/) and publish the gallery:

```sh
bun scripts/gallery.ts --raw cover.raw.png --title "Doorway to a daylight sky" --artifact personal/technology-manifesto
mk artifacts publish "$(mk artifacts path superthread/header-artwork-raw)"
```

`--title` is a short sentence-case name for the painting; `--artifact` is the `project/slug` it heads. The script embeds the file byte for byte, newest first, and replaces the painting when the same artifact is added again. The link label defaults to that artifact's title from the local store (`--label` overrides it), and `--date YYYY-MM-DD` defaults to today. On the M5, run `mk artifacts pull superthread/header-artwork-raw` first.

## Live woven plates (`@mk/plate` and `scripts/plate.ts`)

Use `@mk/plate` for live animated site openers, quiet secondary chapter breaks, monochrome portraits, and looping video plates:

- **Screen weave:** orthogonal **0°/90°** interlocked warp-and-weft threads (key at `0°`, plum shifted half-period at `90°`) on a **4 CSS px** pitch.
- **Square, hairline frames:** `0px` corners and uniform `1px solid var(--border)` hairlines. No plum vertical divider and no corner rectangle stamped on the image.
- **Light and dark:** light mode prints `#16181d` key and `#aa337a` plum on `#ffffff` stock with a drifting `vivid` light breath; dark mode prints `#e7e7e7` white dots illuminated upward on `#16181d` key with `#c074a1` plum.
- **Motion discipline:** live plates pause offscreen and in hidden tabs, and hold frame zero under `prefers-reduced-motion: reduce` and in print. Text, numbers, data, and code stay flat beside the plate, never printed over dots.
- **Subject choice:** prefer real imagery (`--src` / `data-plate-src`) or custom `draw` geometry. Reserve abstract `grid` and `planes` (`cutout=0` on narrow strips `<= 160 px`) for secondary chapter breaks, never as a default artifact opener.

### Spec keys (`@mk/plate` / `scripts/plate.ts`)

| Key | Applies to | Default | Meaning |
| --- | --- | --- | --- |
| `planes` / `grid` | both | `planes` | Geometry kind |
| `ratios=a,b,c,...` | `planes` | `42,24,18,16` | Proportional column weights (at least 2 positive numbers) |
| `shelf=0..0.9` | `planes` | `0.56` | Vertical start of the stepped shadow shelf (`0` disables it) |
| `cutout=0\|1` | `planes` | `1` | Negative-space cutout rectangle (`0` on narrow chapter strips) |
| `positive=0\|1` | both | auto | Dark-mode dot polarity (`1` for real photos, `0` for `planes`/`grid`) |
| `cols=2..16` | `grid` | `6` | Matrix columns |
| `rows=2..12` | `grid` | `4` | Matrix rows |
| `seed=<int>` | both | `1` | Deterministic tonal variation seed |
| `flip` | both | off | Mirror composition horizontally |
| `breath=<level>` | both | `vivid` | Light breath strength: `vivid`, `balanced`, `gentle`, or `off` |
| `still` | both | off | Alias for `breath=off` |
| `pitch=2..8` | both | `4` | CSS dot pitch in pixels |

```sh
# Render woven halftone stills or MP4 loops
bun scripts/plate.ts --src ./portrait.png --mode light --width 800 --height 800 --dpr 2 --out portrait-light.png
bun scripts/plate.ts --src ./portrait.png --mode dark --width 1920 --height 1080 --breath vivid --duration 8 --fps 30 --out video-plate.mp4
```

### Live web and document plates

- **React:** import `Plate` from `@/components/superthread/ui/plate`, size the element in CSS, and pass `src`, `spec`, or a `draw` callback.
- **Plain HTML documents:** add `data-mk="plate"` plus `data-plate="<spec>"` or `data-plate-src="<url>"` (or wrap a child `<img>`) on a sized container, then inline `doc/plate.js` after the sections.

Always inspect rendered output in light and dark modes (and mobile width for responsive openers) before shipping.

## Legacy field art

`@mk/field-art` (4 CSS px round-dot verb fields, key at `45°` and plum at `15°`) remains in this skill for existing installs: `scripts/field.js` (generated by `packages/superthread/scripts/build-field.ts`), `scripts/render.ts`, `scripts/loop.ts`, and [the legacy field spec](references/spec.md). Use `@mk/plate` and `scripts/plate.ts` or `scripts/art.ts` and `scripts/weave.ts` for all new visuals.
