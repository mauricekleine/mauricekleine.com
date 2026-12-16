# mauricekleine.com

[![Hosted on Wolkie](https://wolkie.app/badge.svg)](https://wolkie.app)

Maurice Kleine's public identity monorepo: the site at [mauricekleine.com](https://www.mauricekleine.com), the superthread design system, and its public `superthread-design` skill.

- `apps/web`: the site (TanStack Start, served on Wolkie)
- `apps/buttons`: [mk.wtf/buttons](https://mk.wtf/buttons), a catalog page the site serves
- `apps/share`: artifact sharing at `share.mauricekleine.com`
- `packages/superthread`: design tokens (`DESIGN.md`) and generated CSS
- `skills/superthread-design/`: the public design-system skill

From the repo root:

```sh
bun install
bun run dev      # the site on port 3000
bun run build    # prerender every page
bun run test     # regression tests
```

Wolkie builds and deploys the site on every merge to `main`; `bun run deploy:verify <sha>` confirms it. Site guidance is in `apps/web/AGENTS.md`.
