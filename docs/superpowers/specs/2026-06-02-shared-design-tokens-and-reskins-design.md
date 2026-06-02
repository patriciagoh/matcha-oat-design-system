# Matcha Oat — Shared Design Tokens + Consuming Reskins

**Date:** 2026-06-02
**Status:** Approved (architecture); spec under review
**Spans:** a new `matcha-oat-design-system` repo + `a11y-design-review-checklist` + `wcag-explainer`

## Goal

Give both tools the Matcha Oat identity **and** make the design system maintainable like Tailwind:
one source of truth for colors/type, so changing a token in one place propagates everywhere.
Reskin both apps "clean & restrained," preserving all functionality and WCAG 2.2 AA.

## The maintainability principle

"Change once → updates everywhere" needs two things:
1. **A single source of design tokens.**
2. **The discipline that apps reference tokens only — never raw hex / font literals.**

CSS custom properties deliver (1)+(2) *within* an app; Tailwind's `theme` delivers it for utility
classes. The architecture below makes **both apps derive from the same source**.

## Architecture

### `matcha-oat-design-system` — the single source of truth (new repo)
Promotes the current `design_handoff_matcha_oat` (already WCAG-2.2-AA) to a maintained repo:
- **`tokens.css`** — canonical `:root` custom properties. **The only place real values live.**
- **`tailwind-preset.js`** — a Tailwind preset whose `theme.extend.colors` / `fontFamily` map to the
  **same** variables (`oat: 'var(--oat)'`, `'matcha-deep': 'var(--matcha-deep)'`, `serif: var(--serif)`…).
  Because the Tailwind colors resolve to `var(--…)`, `tokens.css` stays the single source even for
  Tailwind utilities.
- **`fonts.css`** — the Google Fonts `@import` (Newsreader / Hanken Grotesk / Space Mono) with the
  system fallbacks already in the tokens; consumers may swap in self-hosted fonts later in one place.
- **`Design System.html` + `styles.css` + `guide.css`** — the living style guide (moves in from the
  handoff), publishable via GitHub Pages.
- **`README.md`** — what it is + how to consume (Tailwind preset, CSS vars, git dependency, submodule)
  + the WCAG 2.2 AA guarantees + the "tokens only, no raw values" rule.
- **`scripts/check-no-raw-values.mjs`** — the guardrail (see below), reused by consumers' CI.

Distribution is **GitHub-only** (no npm registry — consistent with the unification direction):
build apps install it as a git dependency (`npm i github:patriciagoh/matcha-oat-design-system`); the build-less
static app vendors `tokens.css` via submodule or a sync script.

### Consumers
- **wcag-explainer** (React + Vite + Tailwind): add `matcha-oat-design-system` as a git dependency; wire
  `presets: [require('matcha-oat-design-system/tailwind-preset')]` into `tailwind.config.js`; import its
  `tokens.css` (+ fonts). Components use **semantic utilities** (`bg-oat`, `text-ink`,
  `text-matcha-deep`, `font-serif`, `font-mono`) — no raw color/font literals. `npm update matcha-oat-design-system`
  rolls a token change through automatically.
- **a11y-design-review-checklist** (build-less static `index.html` on Pages): consume `tokens.css`
  as an actual file — **git submodule** of `matcha-oat-design-system` (literal shared file; bump pointer to update)
  *or* a `npm run sync-tokens` copy kept honest by CI. The HTML references only `var(--…)`, so its
  local `tokens.css` is its single source.

### The guardrail (prevents drift)
A CI step in **each** consuming app greps the app's own styles/markup for raw hex colors and
`font-family` literals **outside** the tokens file, and fails if any are found. This is what keeps
"single source" true over time — nobody can quietly hardcode `#6E8B57` again.

## Phases (each its own plan → implement → ship cycle)

- **Phase 0 — `matcha-oat-design-system` repo.** Move the AA handoff files in; add `tailwind-preset.js`, `fonts.css`,
  consumption + maintenance README, the guardrail script, OSS-hygiene to match the other repos
  (LICENSE, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, ARCHITECTURE, CI, Pages for the guide). Push to
  GitHub so it's installable. **Verify:** preset resolves; guide renders; tokens unchanged from the
  approved AA values.
- **Phase 1 — reskin a11y-design-review.** Consume `matcha-oat-design-system` tokens (submodule or sync), rewrite
  the inline `<style>` `:root` + rules + inline-JS style strings to Matcha Oat (clean & restrained),
  add the fonts, add the guardrail to `validate.yml`. **Preview → approve → implement.** Keep all
  audit functionality + AA.
- **Phase 2 — reskin wcag-explainer.** Add the git dependency + Tailwind preset + `tokens.css`/fonts;
  restyle the ~21 components to semantic utilities; re-point the existing focus ring / reduced-motion
  to Matcha Oat tokens; add the guardrail to `ci.yml`. **Preview → approve → implement.** Tests stay
  green (they don't assert on color classes); update any that reference old visuals.

## Locked decisions (defaults — easily revisited at spec review)
- **Personality:** clean & restrained — full palette + type + components, **no** decorative flourishes
  (spinning badge, washi tape, Sacramento script, ambient loops) in these utility apps.
- **Fonts:** Google Fonts CDN link + system fallbacks. Centralized in `matcha-oat-design-system/fonts.css`, so
  switching to self-hosted later is a one-place change.
- **Order:** Phase 0 → Phase 1 (a11y) → Phase 2 (wcag-explainer).
- **Both apps end visually consistent** (same tokens), though stacks differ (vanilla CSS vs Tailwind).

## Out of scope (YAGNI)
- `tokens.json` / SwiftUI exports (add when a non-web consumer appears).
- No functional/feature changes to either app — visual layer only.
- No npm-registry publish.

## Success criteria
- Editing one value in `matcha-oat-design-system/tokens.css` (or a font in `fonts.css`) changes both apps after a
  dependency update / submodule bump — verified by changing a token and seeing both shift.
- Each app's CI guardrail fails on a hardcoded hex/font literal.
- Both apps render in Matcha Oat, keep all features, and pass WCAG 2.2 AA (contrast, focus, motion,
  target size).
