# Architecture

`matcha-oat-design-system` is the single source of truth for the Matcha Oat design system.

| File | What it is |
|---|---|
| `tokens.css` | Canonical CSS custom properties — **the only place real values live** |
| `fonts.css` | Google Fonts import (+ token fallbacks); one place to change font delivery |
| `tailwind-preset.js` | ESM Tailwind preset; theme colors/fonts map to `var(--…)` |
| `styles.css` / `guide.css` / `home.css` / `index.html` | The living style guide (GitHub Pages) |
| `scripts/check-no-raw-values.mjs` | Guardrail consumers run in CI against their own files |

## How consumers stay in sync
- **Build apps (Tailwind):** `npm i github:patriciagoh/matcha-oat-design-system`,
  `presets: [matchaOat]` in `tailwind.config.js`, `import "matcha-oat-design-system/tokens.css"`. Semantic
  utilities (`bg-oat`, `text-matcha-deep`, `font-serif`) resolve to the variables.
- **Static apps:** vendor `tokens.css` via git submodule or a sync script; reference `var(--…)`.

Change a value in `tokens.css` once → every consumer updates on dependency update / submodule bump.
The guardrail prevents drift by failing CI on any hardcoded hex/font literal in a consumer.

## Accessibility
The palette is **WCAG 2.2 AA**: text ≥4.5:1 (`--muted` `#777165`, `--yolk-deep` `#8E6416`), `--matcha`
is non-text-only (use `--matcha-deep` for green text), a `--focus` token (5.6:1 ring), and the
component CSS honors `prefers-reduced-motion`.

## Hosting
GitHub Pages serves `index.html` (the style guide) from `main` root (legacy branch-serve) — no build.
