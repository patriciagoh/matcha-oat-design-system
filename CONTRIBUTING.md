# Contributing to matcha-oat-design-system

This repo is the **single source of truth** for the Matcha Oat design system. Consumers
(`wcag-explainer`, `a11y-design-review-checklist`) derive their look from it.

## The rule
**All real values live in `tokens.css`.** Everything else references them via `var(--…)` (or the
Tailwind preset, which maps to the same variables). Never hardcode a hex color or a `font-family`
literal in a consumer — the `scripts/check-no-raw-values.mjs` guardrail enforces this in CI.

## Dev
```bash
npm ci
npm test                 # preset shape + guardrail behavior
open index.html          # the living style guide
```

## Changing the system
Edit `tokens.css` (values) or `fonts.css` (delivery). Consumers pick the change up via their git
dependency / submodule. Keep WCAG 2.2 AA — see ARCHITECTURE.md.
