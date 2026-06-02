# matcha-oat-design-system

The shared **design-token source of truth** for patriciagoh.com projects — CSS custom properties +
a Tailwind preset, **WCAG 2.2 AA**. Change a color or font here once; every consumer updates.

**Live style guide:** https://patriciagoh.github.io/matcha-oat-design-system/

## Use it

**Tailwind / build apps** (`wcag-explainer`):
```bash
npm i github:patriciagoh/matcha-oat-design-system
```
```js
// tailwind.config.js (ESM)
import matchaOat from "matcha-oat-design-system/tailwind-preset";
export default { presets: [matchaOat], content: ["./index.html", "./src/**/*.{ts,tsx}"] };
```
```ts
// once, globally
import "matcha-oat-design-system/tokens.css";
import "matcha-oat-design-system/fonts.css";
```
Then use semantic utilities: `bg-oat`, `text-ink`, `text-matcha-deep`, `font-serif`, `font-mono`.

**Static apps** (`a11y-design-review-checklist`): vendor `tokens.css` (git submodule or a sync
script) and reference `var(--…)`. Link `fonts.css` for the web fonts.

## The one rule
Real values live only in `tokens.css` (delivery in `fonts.css`). Consumers reference tokens — never
hardcode a hex or font. CI guardrail: `node node_modules/matcha-oat-design-system/scripts/check-no-raw-values.mjs <your-files>`.

## Accessibility
WCAG 2.2 AA — see [ARCHITECTURE.md](ARCHITECTURE.md).

---

# Handoff: Matcha Oat — patriciagoh.com Design System

## Overview
"Matcha Oat" is the visual system behind **patriciagoh.com**, the personal portfolio
of an engineering manager. The voice is warm and editorial: oat-paper backgrounds,
matcha greens as the brand color, a single egg-yolk accent, serif headlines over a
grotesk workhorse, and a monospace for anything technical. This package documents the
full system so it can be reimplemented in a real codebase.

## About the Design Files
The files in this bundle are **design references created in HTML/CSS** — a prototype
and a living style guide that show the intended look and behavior. They are **not
production code to ship directly**. The task is to **recreate this system in the target
codebase's environment** (React, Vue, Svelte, SwiftUI, Tailwind, native, etc.) using
its established patterns. If no environment exists yet, pick the most appropriate
framework and implement the system there.

The single most reusable artifact is **`tokens.css`** — the complete set of design
tokens as CSS custom properties. Map these into whatever theming mechanism the target
codebase uses (Tailwind `theme.extend`, a CSS-in-JS theme object, design-token JSON,
SwiftUI `Color`/`Font` extensions, etc.).

## Fidelity
**High-fidelity.** All colors, typography, spacing, radii, shadows, and interaction
timings are final and exact. Recreate the components pixel-faithfully using the
codebase's own component primitives.

---

## Design Tokens

### Color
| Token | Hex | Role |
|---|---|---|
| `--oat` | `#FAF7EF` | Page background |
| `--paper` | `#FFFFFF` | Cards, raised surfaces |
| `--ink` | `#23211B` | Primary text |
| `--ink-2` | `#4C483E` | Secondary text / body copy |
| `--muted` | `#777165` | Tertiary text, meta, captions (WCAG AA 4.5:1) |
| `--line` | `#E8E2D5` | Hairline dividers |
| `--line-2` | `#DAD3C3` | Card borders (slightly stronger) |
| `--matcha` | `#6E8B57` | Brand green: rules, dots, accents |
| `--matcha-deep` | `#4E6B3A` | Eyebrows, links, hover text |
| `--matcha-tint` | `#EDF1E5` | Chip / tag / soft callout fields (border `#DBE3CF`) |
| `--yolk` | `#E8B23C` | Underlines, active states, washes |
| `--yolk-deep` | `#8E6416` | "Why" labels, accent text (WCAG AA 4.9:1) |
| `--yolk-tint` | `#FBEDC6` | "Why this matters" callout (text `#6A5320`) |
| terminal bg | `#26241D` | Dark surface (git-log motif) |

**Usage rules**
- Neutrals carry the page. Matcha is the brand voice. **Yolk is the only accent** —
  reserve it for underlines, hover states, active nav, and the "Why" callout. Never use
  yolk as a large background field.
- Shadows are always **brown-tinted**, never black/grey.
- Borders are warm (`--line` / `--line-2`), never cool grey.

**Language dots** (small status dots on repo/lesson cards):
Markdown `#6E8B57` · TypeScript `#3178C6` · MDX `#F9AC00` · Docs `#E8B23C`

### Typography
Four faces. Load via Google Fonts:
`Newsreader` (opsz 6–72, wght 400/500/600 + italic), `Hanken Grotesk` (400/500/600/700),
`Space Mono` (400/700), `Sacramento` (400).

| Family | Token | Use |
|---|---|---|
| Newsreader (serif) | `--serif` | Headlines, leads, "ideas" — 400 weight, italic for emphasis |
| Hanken Grotesk (sans) | `--sans` | UI, body, labels — the workhorse |
| Space Mono (mono) | `--mono` | Code, repo names, stats, meta numerals |
| Sacramento (script) | `--script` | Signature moments only (e.g. footer flourish) |

**Type scale** (size / line-height / tracking):
| Role | Family | Size | Line | Tracking | Color |
|---|---|---|---|---|---|
| Display / H1 | serif | 54px | 1.02 | −0.025em | ink (em → matcha-deep) |
| Hero lead | serif | 35px | 1.26 | −0.012em | ink, max 19ch |
| Section title | serif | 34px | 1.10 | −0.02em | ink, max 24ch |
| Reach lead | serif | 26px | 1.25 | −0.015em | ink |
| Eyebrow | sans 600 | 12.5px | — | 0.2em, UPPERCASE | matcha-deep |
| Body | sans 400 | 15.5px | 1.6 | — | ink-2, max 42ch |
| Meta key | sans 600 | 11px | — | 0.13em, UPPERCASE | muted |
| Mono / stat | mono 700 | 12.5px | — | — | muted (b → ink-2) |
| Script accent | script | 38px | 1.0 | — | ink |

Italic serif in `--matcha-deep` is the recurring "emphasis" treatment in headlines.

### Spacing & layout
- Content max width **1180px**, side gutters **48px** desktop / **26px** mobile.
- Section vertical rhythm: **62–64px** padding top/bottom, hairline divider between.
- Card padding: **20–34px** depending on density.

### Radii
`8px` small · `12px` cards · `14px` larger cards/demos · `16px` contact cards · `999px` pills.

### Elevation (shadows)
- Card: `0 14px 30px rgba(60,50,30,0.10)`
- Portrait: `0 24px 60px rgba(60,48,28,0.16)`
- Badge: `0 8px 22px rgba(60,48,28,0.16)`

---

## Components

All component CSS lives in `styles.css` (shared tokens + repo/list/lesson/terminal
directions) and `home.css` (homepage layout). Class names below match those files.

### Section eyebrow (`.hsec-eyebrow` / `.sw-eyebrow`)
Tracked uppercase label in `--matcha-deep`, preceded by a 22–26px × 1.5px matcha rule
(`::before`). Used to open every section.

### Nav links (`.hnav-links a`)
12px, 600, 0.14em uppercase, `--ink-2`. Hover → `--ink`. Active item (`.here`) gets a
2px `--yolk` underline. Color transition `.18s`.

### Chip (`.d2-chip`)
Mono, 12.5px, `--matcha-deep` on `--matcha-tint`, 1px `#DBE3CF` border, pill radius,
8px×15px padding.

### Buttons
- **Solid** (`.reach-cta`): `--ink` bg, `--oat` text, 10px radius, 13px×20px padding.
  Hover → `--matcha-deep` bg + `translateY(-2px)`, `.2s`.
- **Inline link** (`.d2-link`): 13px 600 `--matcha-deep` with a `→` that slides
  `translateX(3–4px)` on hover.

### Repo card (`.d2-card`)
`--paper`, 1px `--line-2`, 14px radius, 24px padding. Header = mono repo name
(`patriciagoh/` prefix in `--muted`) + language dot/label. Body description in `--ink-2`.
Signature **"Why" block** (`.d2-why`): `--yolk-tint` field, 10px radius, with an uppercase
`--yolk-deep` "WHY" label and the payoff line. Footer = mono stats + inline link, divided
by a hairline. Hover: `translateY(-3px)` + `--shadow-card`, `.2s`.

### CTA tile (`.d2-cta`)
Same grid slot as a card but with a **dashed matcha border** (`#C3D0B2`) on
`--matcha-tint`. Serif title + body + mono "go" line with sliding arrow.

### Contact cards (`.reach-card`, `.reach-card.warm`)
16px radius, 34px padding. The "warm" variant uses a matcha gradient
(`linear-gradient(160deg,#F4F7EE,#EDF1E5)`, border `#D8E1CC`) and a serif lead. Email
link (`.reach-email`) is serif 26px with a yolk underline; "find me" list (`.reach-links`)
indents + recolors on hover.

### Editorial list row (`.d1-row`)
Grid `42px 1fr 220px 30px`. Mono index, serif name with a yolk underline that wipes in,
body description, meta column (language line + mono substats), and a `→` that fades in
from the left. Hover: row slides right + a left-to-right yolk wash, `.22s`.

### Brand marks
- **Wordmark**: uppercase tracked name + matcha middot (`·`) + CJK name, underscored by
  a hand-drawn zigzag SVG (matcha stroke, 2px, round caps).
- **Maker's badge**: circular `textPath` ("BY PATRICIA GOH · MADE IN VANCOUVER ·") that
  spins 360° over 18s linear infinite, with a rusty `#C0533A` star centered.
- **Washi tape**: a `120×24px` strip of yolk at 42% alpha, rotated −1.5°, over the portrait.

---

## Interactions & Motion

A tight vocabulary — short `ease` transitions on hover, two slow ambient loops.
**Nothing bounces; everything settles.** No custom cubic-beziers, no spring.

**Timing tokens**
| Duration | Applies to |
|---|---|
| `.18s` | Color-only shifts (nav links, text hovers) |
| `.20s` | The workhorse — lifts, arrow nudges, buttons, indents |
| `.22s` | List rows — slide + background wash together |
| `.25s` | Underline grow (slowest, most deliberate) |

**Hover patterns**
- **Lift** — `translateY(-3px)` + brown shadow on cards.
- **Arrow nudge** — `translateX(3–4px)` on link arrows.
- **Underline grow** — `background-size` 0→100% on a 1.5–2px gradient underline; matcha
  by default, swaps to yolk on hover for hero links.
- **Indent** — `padding-left` step (8–10px) + recolor to matcha-deep on list items.
- **Row wash** — row slides right + a left-to-right yolk gradient fades in.
- **Button** — ink → matcha-deep + `translateY(-2px)`.

**Ambient loops**
- **Badge spin** — `360deg` / `18s` linear infinite.
- **Available pulse** — expanding matcha ring (`box-shadow` 0→14px), `2s` ease-out, on the
  "open to" status dot.
- **Terminal cursor** — hard on/off blink, `1.1s` `steps(1)`, no fade.

> **Reduced motion:** the ambient loops are gated for accessibility — `styles.css` carries a
> `@media (prefers-reduced-motion: reduce)` block that stops all animations and collapses
> transitions when the user asks for less motion. (Implemented, not just recommended.)

---

## Accessibility (WCAG 2.2 AA)

This system targets **WCAG 2.2 Level AA**. The changes below are baked into the tokens and CSS so
a faithful reimplementation inherits them.

- **Color contrast (1.4.3 / 1.4.11).** All text meets ≥4.5:1. Two brand colors were darkened the
  minimum needed: `--muted` `#938C7D → #777165` (4.5:1) and `--yolk-deep` `#C2891E → #8E6416`
  (4.9:1). `--matcha` (3.6:1) is a **non-text** color only — rules, dots, borders; text uses
  `--matcha-deep` (5.6:1). `--yolk` stays bright (it's a decorative wash/underline, never the sole
  state indicator).
- **Use of color (1.4.1).** The active nav item is signaled by **weight + ink color + underline**,
  not the yolk underline alone. Language dots always carry a text label, so hue is never the only
  cue.
- **Focus visible (2.4.7).** Every interactive element gets a `var(--focus)` ring
  (2px `--matcha-deep`, 5.6:1) via `:focus-visible`.
- **Reduced motion (2.3.3 / 2.2.2).** A `@media (prefers-reduced-motion: reduce)` block in
  `styles.css` stops the badge spin, terminal blink, and pulse, and collapses hover transitions.
- **Target size (2.5.8).** Nav links and buttons reserve a ≥24×24px hit area; inline text links use
  the WCAG inline exception.

When reimplementing, keep these guarantees: use `--matcha-deep` (not `--matcha`) for any green
text, carry a non-color cue alongside any color-coded state, ship the focus ring, and honor
`prefers-reduced-motion`.

---

## Voice & Principles
1. **Warm, not corporate** — first-person, a little wry ("Powered by hot chocolate").
   Human details (CJK name, Vancouver flag, washi tape) keep it personal.
2. **One accent, used sparingly** — matcha is the brand; yolk is the highlighter.
3. **Serif thinks, sans works** — ideas/headlines in Newsreader; UI/body in Hanken Grotesk;
   mono for anything that reads as code.
4. **Earn every element** — each card answers "so what?" with a one-line Why. No filler
   stats, no decorative gradients; generous whitespace over density.

---

## Assets
- `assets/portrait-warm.png` — hero portrait (object-position 50% 12%, aspect ~600/720).
  Replace with the real subject photo in production.
- The zigzag, badge, and tape are pure SVG/CSS (see the components and `index.html`)
  — no image files needed.

## Files in this bundle
| File | What it is |
|---|---|
| `tokens.css` | **Start here.** All design tokens as CSS custom properties. |
| `styles.css` | Shared tokens + repo grid, editorial list, lesson, and terminal component CSS. |
| `home.css` | Homepage layout (nav, hero, sections, contact, footer). |
| `guide.css` | Style-guide chrome (only needed to render `index.html`). |
| `index.html` | The living style guide — open in a browser to see every token, type spec, component, and motion pattern rendered live. |
| `assets/portrait-warm.png` | Placeholder portrait. |

To view the style guide locally, serve the folder and open `index.html`
(it links `styles.css`, `home.css`, `guide.css`).
