# Product

## Register

Brand

## Users

People who land here from X, LinkedIn, GitHub, Hackadam, or a project footer and want to know who Maurice is in 30 seconds: fellow indie makers, potential clients/collaborators, meetup attendees, recruiters. They skim, click through to a project or a profile, and leave. Mobile-heavy traffic from social links.

## Product Purpose

Maurice's personal one-pager: the hub of his indie-hacker identity. It routes to his side quests (Mockly, Fluncle, Hackadam, Nonobench), states his day job (AI Engineering Lead at Waimakers), owns his ended experiments (the graveyard), mirrors his essays from X and LinkedIn at `/essays`, and links his public profiles. Success = a visitor immediately gets his vibe ("I build small internet things, and sometimes they work.") and clicks onward.

## Brand Personality

Playful, honest, understated. A builder talking to builders: natural sentence case, short lines, proof over hype, self-deprecating but never insecure. Core philosophy woven in: life is a series of experiments, even the ended ones count; 168 hours a week; the biggest comfort zone possible. Voice rules live in `../../../soliton/brand/voice.md` from this file (no em dashes, no "X isn't just Y. It's Z", no buzzwords).

## Anti-references

- The generic dev personal site: monospace font + off-white + accent links.
- Corporate consultant pages: headshot-and-services, "empowering businesses through AI".
- Fluncle/Spinup clones: siblings share cosmic DNA, but this page is calmer and personal, not a product landing.
- Resume-shaped pages. No timeline, no skills grid, no testimonials.

## Design Principles

1. **Flat where you read, printed where you look.** Stock-first pages in light and dark mode with uniform 1 px hairlines, anchored by Maurice's portrait screened in 4 px orthogonal `0°/90°` woven halftone with vivid light breath on the home opener.
2. **Ended experiments are shown, not hidden.** The graveyard is a first-class section; outcomes stated plainly.
3. **One page, one scroll, every word earns its place.** Copy in Maurice's voice is the content; nothing padded. Essays get their own pages so the one-pager stays one page.
4. **Small internet thing.** Prerendered HTML from a small TanStack Start app on Cloudflare Workers. Pages stay light enough to read like hand-written ones. The craft is the flex.
5. **Route outward.** Every project and profile is one obvious click away.

## Accessibility & Inclusion

WCAG AA contrast in both modes (body text ≥4.5:1). The halftone plate prints a still frame under `prefers-reduced-motion` and in print. Keyboard-visible focus states. Semantic single-page structure, meaningful link text, alt text in voice.
