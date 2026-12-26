# Data display

IDs, times, code and any figure that must hold a column set in Fragment Mono, because Supreme and Erode have no tabular figures, and numbers in a table align right. A table row is 48 px, and the board's row is 56 px.

## Rows

- A status on a row is a fact the row is about: it prints through `Badge`, and only where the list exists to show status, such as a run or board table. A personal list prints none.
- A log prints how each entry ended as a plain word with no badge: `Done`, `Needs you`, `Failed`, `Skipped` or `Paused`. Ink follows what is open, so a failure a retry closed prints as quietly as done, and a ship's word is its own.
- A label prints as muted text, never as a badge.
- Age prints neutral and uncoloured (`since Friday`) from `@mk/time-words`.
- Below a `job-sheet`, nothing looks like work: plain rows and a door, no boxes.

## Timelines

On a timeline, solid means an event and nothing else: no elapsed fill, and nothing solid on a loading track.

## Numbers

- A page prints no number the app can't vouch for: no estimated total, no finish time, no streak and no missed count.
- A count in a nav never asks for attention: only decisions waiting may print as a backlog, and a library's item counts stay muted reference.

## Zero, missing and comparisons (F14)

Show a real zero as zero and a missing value as missing. When a comparison starts from zero, use a count or plain explanation instead of a percentage growth badge. Neutral or undefined change uses the neutral treatment (the queued ink and its dash glyph), without implying success or failure. A state is one of the five statuses, shown as a badge with its glyph and its word.

## Chart legends (F15)

Derive chart marks and their legend swatches from the same style definition. A chart series is a ship's series: it prints in the ship's spot through its line screen (`texture-line-<ship>`), whose angle keeps the series apart without colour. `--chart-1` to `--chart-5` carry five of the spots in chart order: orbit, constellation, quanta, artifacts, trisys. The swatch repeats the plotted mark's colour, screen and outline. Include only series present in the view. The system gives colour to ship series only, so ask before giving another kind of series a spot.
