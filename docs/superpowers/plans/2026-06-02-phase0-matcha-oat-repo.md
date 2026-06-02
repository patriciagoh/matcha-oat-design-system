# Matcha Oat — Phase 0: Shared Token Source Repo

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up `/Users/patricia/matcha-oat-design-system` as the single source of truth for the Matcha Oat design system — the WCAG-AA `tokens.css` plus a Tailwind preset that derives from those same variables, a reusable "no raw values" guardrail, the living style guide, and OSS hygiene — installable GitHub-only.

**Architecture:** `tokens.css` holds every real value as CSS custom properties. `tailwind-preset.js` (ESM) maps Tailwind's theme onto `var(--…)`, so tokens.css stays the only place values live even for Tailwind. Consumers install via git dependency (build apps) or submodule/sync (static apps). A guardrail script (shipped here, run by consumers' CI) fails on hardcoded hex/font literals.

**Tech Stack:** Plain CSS custom properties, an ESM Tailwind preset, Node `node --test`, GitHub Actions, GitHub Pages.

**Repo:** `/Users/patricia/matcha-oat-design-system` (already `git init`-ed; the spec is committed).

**Source of files:** the WCAG-AA handoff at `/Users/patricia/Downloads/design_handoff_matcha_oat/`.

---

## File Structure (target)

```
matcha-oat-design-system/
├── tokens.css            # canonical CSS custom properties (the single source)
├── fonts.css             # Google Fonts @import + fallbacks (one place to swap fonts)
├── tailwind-preset.js    # ESM preset mapping Tailwind theme → var(--…)
├── styles.css            # living style-guide component CSS (from handoff)
├── guide.css             # style-guide chrome (from handoff)
├── home.css              # homepage-layout CSS (from handoff)
├── index.html            # the living style guide (renamed from "Design System.html"; Pages landing)
├── assets/               # portrait placeholder (from handoff)
├── scripts/
│   └── check-no-raw-values.mjs   # reusable guardrail (consumers invoke on their app files)
├── tests/
│   ├── tailwind-preset.test.js   # preset shape
│   └── check-no-raw-values.test.js  # guardrail behavior (fixtures)
├── package.json          # name "matcha-oat-design-system", ESM, exports, scripts
├── README.md             # what it is + how to consume + maintenance rule + AA
├── LICENSE  CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md  ARCHITECTURE.md
└── .github/{workflows/ci.yml, workflows/deploy-pages.yml, ISSUE_TEMPLATE/*, PULL_REQUEST_TEMPLATE.md}
```

---

### Task 1: Bring the handoff files in

**Files:** copy from `/Users/patricia/Downloads/design_handoff_matcha_oat/` into the repo root.

- [ ] **Step 1: Copy the system files (not the throwaway preview)**

```bash
cd /Users/patricia/matcha-oat-design-system
SRC="/Users/patricia/Downloads/design_handoff_matcha_oat"
cp "$SRC/tokens.css" "$SRC/styles.css" "$SRC/home.css" "$SRC/guide.css" "$SRC/README.md" .
cp -R "$SRC/assets" .
cp "$SRC/Design System.html" ./index.html   # rename → Pages landing, URL-safe
```
(Do **not** copy `accessibility-preview.html` — it was a throwaway mockup.)

- [ ] **Step 2: Add a `.gitignore`**

```bash
printf 'node_modules/\n.DS_Store\n*.log\n' > .gitignore
```

- [ ] **Step 3: Verify the guide still references its CSS (relative links intact)**

Run: `grep -n 'rel="stylesheet"' index.html`
Expected: links to `styles.css`, `home.css`, `guide.css` (relative — unchanged by the rename).

- [ ] **Step 4: Commit**

```bash
git add -A
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "feat: promote Matcha Oat handoff into the source repo"
```

---

### Task 2: Promote two documented values to real tokens

The handoff leaves `matcha-tint` border and `yolk-tint` text as **comments**. The preset and consumers need them as referenceable tokens.

**Files:** Modify `tokens.css`.

- [ ] **Step 1: Replace the two comment lines with real tokens**

Change:
```css
  --matcha-tint:  #EDF1E5; /* chip / tag / soft callout fields */
  /* border used on matcha-tint fields: #DBE3CF */
```
to:
```css
  --matcha-tint:  #EDF1E5; /* chip / tag / soft callout fields */
  --matcha-tint-border: #DBE3CF; /* border on matcha-tint fields */
```
And change:
```css
  --yolk-tint:    #FBEDC6; /* "Why this matters" callout field */
  /* text on yolk-tint: #6A5320 */
```
to:
```css
  --yolk-tint:    #FBEDC6; /* "Why this matters" callout field */
  --yolk-tint-text: #6A5320; /* text on yolk-tint — AA 6.3:1 */
```

- [ ] **Step 2: Verify tokens.css still has the approved AA values (unchanged)**

Run: `grep -E "muted:|yolk-deep:|matcha-tint-border|yolk-tint-text" tokens.css`
Expected: `--muted: #777165`, `--yolk-deep: #8E6416`, and the two new tokens present.

- [ ] **Step 3: Commit**

```bash
git add tokens.css
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "feat: promote matcha-tint-border + yolk-tint-text to real tokens"
```

---

### Task 3: `fonts.css`

**Files:** Create `fonts.css`.

- [ ] **Step 1: Write it** (matches the handoff's font set; system fallbacks live in tokens.css)

```css
/* Matcha Oat — web fonts. The single place to change font delivery.
   To self-host instead, replace this @import with @font-face rules; nothing
   else changes because everything references the --serif/--sans/--mono tokens. */
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Hanken+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=Sacramento&display=swap');
```

- [ ] **Step 2: Commit**

```bash
git add fonts.css
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "feat: add fonts.css (Google Fonts import + token fallbacks)"
```

---

### Task 4: Tailwind preset (TDD) + `package.json`

**Files:** Create `tailwind-preset.js`, `tests/tailwind-preset.test.js`, `package.json`.

- [ ] **Step 1: Write `package.json`**

```json
{
  "name": "matcha-oat-design-system",
  "version": "1.0.0",
  "private": true,
  "description": "Matcha Oat — shared design-token source for patriciagoh.com projects: CSS custom properties + a Tailwind preset, WCAG 2.2 AA. Distributed via GitHub (no npm registry).",
  "license": "MIT",
  "type": "module",
  "exports": {
    "./tokens.css": "./tokens.css",
    "./fonts.css": "./fonts.css",
    "./tailwind-preset": "./tailwind-preset.js"
  },
  "files": ["tokens.css", "fonts.css", "tailwind-preset.js", "styles.css", "guide.css", "home.css", "assets", "scripts"],
  "scripts": {
    "test": "node --test"
  }
}
```

- [ ] **Step 2: Write the failing test** `tests/tailwind-preset.test.js`

```javascript
import { test } from 'node:test';
import assert from 'node:assert/strict';
import preset from '../tailwind-preset.js';

test('preset maps colors to CSS variables (single source stays tokens.css)', () => {
  const c = preset.theme.extend.colors;
  assert.equal(c.oat, 'var(--oat)');
  assert.equal(c.ink.DEFAULT, 'var(--ink)');
  assert.equal(c.ink['2'], 'var(--ink-2)');
  assert.equal(c.matcha.deep, 'var(--matcha-deep)');
  assert.equal(c.yolk.DEFAULT, 'var(--yolk)');
  assert.equal(c.yolk['tint-text'], 'var(--yolk-tint-text)');
});

test('preset exposes the three workhorse font families as variables', () => {
  const f = preset.theme.extend.fontFamily;
  assert.equal(f.serif, 'var(--serif)');
  assert.equal(f.sans, 'var(--sans)');
  assert.equal(f.mono, 'var(--mono)');
});
```

- [ ] **Step 3: Run it, watch it fail**

Run: `cd /Users/patricia/matcha-oat-design-system && node --test`
Expected: FAIL — `Cannot find module '../tailwind-preset.js'`.

- [ ] **Step 4: Write `tailwind-preset.js`**

```javascript
/**
 * Matcha Oat — Tailwind preset.
 * Every color/font resolves to a CSS custom property from tokens.css, so
 * tokens.css remains the single source of truth even for Tailwind utilities.
 *
 * Usage (consumer tailwind.config.js, ESM):
 *   import matchaOat from "matcha-oat-design-system/tailwind-preset";
 *   export default { presets: [matchaOat], content: [...] };
 * and once globally:  import "matcha-oat-design-system/tokens.css"; import "matcha-oat-design-system/fonts.css";
 */
export default {
  theme: {
    extend: {
      colors: {
        oat: "var(--oat)",
        paper: "var(--paper)",
        ink: { DEFAULT: "var(--ink)", 2: "var(--ink-2)" },
        muted: "var(--muted)",
        line: { DEFAULT: "var(--line)", 2: "var(--line-2)" },
        matcha: {
          DEFAULT: "var(--matcha)",
          deep: "var(--matcha-deep)",
          tint: "var(--matcha-tint)",
          "tint-border": "var(--matcha-tint-border)",
        },
        yolk: {
          DEFAULT: "var(--yolk)",
          deep: "var(--yolk-deep)",
          tint: "var(--yolk-tint)",
          "tint-text": "var(--yolk-tint-text)",
        },
        term: {
          bg: "var(--term-bg)",
          bar: "var(--term-bar)",
          line: "var(--term-line)",
          text: "var(--term-text)",
        },
      },
      fontFamily: {
        serif: "var(--serif)",
        sans: "var(--sans)",
        mono: "var(--mono)",
        script: "var(--script)",
      },
      borderRadius: {
        sm: "var(--r-sm)", md: "var(--r-md)", lg: "var(--r-lg)",
        xl: "var(--r-xl)", pill: "var(--r-pill)",
      },
      boxShadow: {
        card: "var(--shadow-card)", portrait: "var(--shadow-portrait)", badge: "var(--shadow-badge)",
      },
      maxWidth: { content: "var(--maxw)" },
      transitionDuration: { color: "180ms", base: "200ms", row: "220ms", ul: "250ms" },
    },
  },
};
```

- [ ] **Step 5: Run it, watch it pass**

Run: `cd /Users/patricia/matcha-oat-design-system && node --test`
Expected: PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
git add tailwind-preset.js tests/tailwind-preset.test.js package.json
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "feat: add Tailwind preset (maps theme to tokens.css vars) + package.json"
```

---

### Task 5: "No raw values" guardrail (TDD)

**Files:** Create `scripts/check-no-raw-values.mjs`, `tests/check-no-raw-values.test.js`.

- [ ] **Step 1: Write the failing test** `tests/check-no-raw-values.test.js`

```javascript
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';

const script = fileURLToPath(new URL('../scripts/check-no-raw-values.mjs', import.meta.url));
function run(contents) {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'mo-guard-'));
  const f = path.join(dir, 'app.css');
  writeFileSync(f, contents);
  return spawnSync('node', [script, f], { encoding: 'utf8' });
}

test('passes when only CSS variables are used', () => {
  const r = run('.x{ color: var(--ink); background: var(--oat); font-family: var(--sans); }');
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('fails on a raw hex color', () => {
  const r = run('.x{ color: #6E8B57; }');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /raw color/i);
});

test('fails on a raw font-family literal', () => {
  const r = run('.x{ font-family: "Helvetica", sans-serif; }');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /font-family/i);
});
```

- [ ] **Step 2: Run it, watch it fail**

Run: `cd /Users/patricia/matcha-oat-design-system && node --test`
Expected: the three guardrail tests FAIL — module not found.

- [ ] **Step 3: Write `scripts/check-no-raw-values.mjs`**

```javascript
#!/usr/bin/env node
/**
 * Guardrail: fail if raw color hexes or font-family literals appear in the
 * given files. Consumers run this in CI against their own app styles/markup so
 * design values only ever come from matcha-oat-design-system tokens.
 *
 * Usage: node check-no-raw-values.mjs <file...>
 */
import { readFileSync } from "node:fs";

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("usage: check-no-raw-values.mjs <file...>");
  process.exit(2);
}

const HEX = /#[0-9a-fA-F]{3,8}\b/;
const violations = [];

for (const file of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    const hex = line.match(HEX);
    if (hex) violations.push(`${file}:${i + 1}  raw color "${hex[0]}" — use a token`);
    if (/font-family\s*:/i.test(line) && !/var\(--/.test(line)) {
      violations.push(`${file}:${i + 1}  raw font-family — use var(--serif|--sans|--mono)`);
    }
  });
}

if (violations.length) {
  console.error("Hardcoded design values found (use matcha-oat-design-system tokens):\n" + violations.join("\n"));
  process.exit(1);
}
console.log(`OK — no raw design values in ${files.length} file(s).`);
```

- [ ] **Step 4: Run it, watch it pass**

Run: `cd /Users/patricia/matcha-oat-design-system && node --test`
Expected: all tests PASS (preset 2 + guardrail 3 = 5).

- [ ] **Step 5: Commit**

```bash
git add scripts/check-no-raw-values.mjs tests/check-no-raw-values.test.js
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "feat: add reusable no-raw-values guardrail + tests"
```

---

### Task 6: OSS hygiene (match the sibling repos' bar)

**Files:** Create `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `ARCHITECTURE.md`.

- [ ] **Step 1: LICENSE** — MIT, `Copyright (c) 2026 Patricia Goh`. (Copy the exact MIT text from `/Users/patricia/wcag-explainer/LICENSE` and keep the same copyright line.)

- [ ] **Step 2: CODE_OF_CONDUCT.md** — Contributor Covenant 2.1, contact `patricia.goh@ada.support`. (Identical to `/Users/patricia/wcag-explainer/CODE_OF_CONDUCT.md` — copy it.)

- [ ] **Step 3: SECURITY.md**

```markdown
# Security Policy

## Reporting a vulnerability
Report security issues privately to **patricia.goh@ada.support**. Do not open a public issue.

## Scope
This repo ships static design assets — CSS custom properties, a Tailwind preset (pure data), a
static style guide, and small Node dev scripts. There is no server and no user data.

## Secrets
No secrets are stored here, and the scripts require no credentials.

## Supported versions
The latest `main` is the only supported version.
```

- [ ] **Step 4: CONTRIBUTING.md**

```markdown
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
```

- [ ] **Step 5: ARCHITECTURE.md**

```markdown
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
```

- [ ] **Step 6: Commit**

```bash
git add LICENSE CONTRIBUTING.md CODE_OF_CONDUCT.md SECURITY.md ARCHITECTURE.md
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "docs: add OSS hygiene (license, CoC, security, contributing, architecture)"
```

---

### Task 7: CI + issue/PR templates

**Files:** Create `.github/workflows/ci.yml`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/{bug_report.yml,feature_request.yml,config.yml}`.

- [ ] **Step 1: `ci.yml`**

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "24"
      - run: npm ci || npm install
      - name: Tests (preset + guardrail)
        run: npm test
```
(`npm ci` needs a lockfile; `|| npm install` covers the first run before one exists. After Task 8 verification a lockfile will exist.)

- [ ] **Step 2: `PULL_REQUEST_TEMPLATE.md`**

```markdown
## What & why

## Checklist
- [ ] `npm test` passes (preset + guardrail)
- [ ] Real values changed only in `tokens.css` / `fonts.css` (consumers reference tokens)
- [ ] Palette still WCAG 2.2 AA
```

- [ ] **Step 3: `ISSUE_TEMPLATE/config.yml`**

```yaml
blank_issues_enabled: false
contact_links:
  - name: The living style guide
    url: https://patriciagoh.github.io/matcha-oat-design-system/
    about: See every token, type spec, and component rendered live.
```

- [ ] **Step 4: `ISSUE_TEMPLATE/bug_report.yml`**

```yaml
name: Bug report
description: A token, the preset, the guardrail, or the style guide is wrong
labels: [bug]
body:
  - type: textarea
    id: what
    attributes: { label: What happened?, description: Expected vs actual }
    validations: { required: true }
```

- [ ] **Step 5: `ISSUE_TEMPLATE/feature_request.yml`**

```yaml
name: Feature request
description: Propose a token, a preset mapping, or a system change
labels: [enhancement]
body:
  - type: textarea
    id: proposal
    attributes: { label: Proposal }
    validations: { required: true }
```

- [ ] **Step 6: Commit**

```bash
git add .github
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "ci: add test workflow + issue/PR templates"
```

---

### Task 8: README for the repo

**Files:** Modify `README.md` (the handoff README came in at Task 1 — prepend a repo-usage section and keep the design-token reference below it).

- [ ] **Step 1: Prepend a "Using this design system" section** above the existing handoff content:

```markdown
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
```
(Keep the existing handoff README content — token tables, components, motion — below this.)

- [ ] **Step 2: Commit**

```bash
git add README.md
git -c user.name='Patricia Goh' -c user.email='patricia.goh@ada.support' commit -m "docs: README — how to consume matcha-oat-design-system"
```

---

### Task 9: Verification

- [ ] **Step 1: Tests green + lockfile created**

Run: `cd /Users/patricia/matcha-oat-design-system && npm install && npm test`
Expected: 5 tests pass; `package-lock.json` now exists (commit it: `git add package-lock.json && git commit -m "chore: add lockfile"`).

- [ ] **Step 2: Guardrail behaves on a real consumer-style file**

Run:
```bash
cd /Users/patricia/matcha-oat-design-system
printf '.x{color:var(--ink)}' > /tmp/ok.css && node scripts/check-no-raw-values.mjs /tmp/ok.css   # OK
printf '.x{color:#fff}' > /tmp/bad.css && node scripts/check-no-raw-values.mjs /tmp/bad.css; echo "exit=$?"   # exit=1
```
Expected: first prints OK; second exits 1.

- [ ] **Step 3: Tokens unchanged from approved AA values**

Run: `grep -E "muted:|yolk-deep:" tokens.css`
Expected: `#777165` and `#8E6416`.

- [ ] **Step 4: Style guide renders**

Run: `open index.html` — confirm it shows the palette/type/components (warm Matcha Oat, AA swatches).

---

## Self-Review

**Spec coverage:**
- Single source `tokens.css` → Tasks 1–2 ✓
- Tailwind preset mapping to vars → Task 4 ✓
- `fonts.css` one-place font delivery → Task 3 ✓
- Guardrail (reusable) → Task 5 ✓
- Living guide + Pages → Task 1 (index.html), Task 7 (config link), ARCHITECTURE notes branch-serve ✓
- OSS hygiene + CI → Tasks 6–7 ✓
- Consumption docs (git dep / submodule / "tokens only") → Task 8 + ARCHITECTURE ✓
- GitHub-only distribution → README/ARCHITECTURE ✓ (push + `gh repo create` handled at branch-finish)
- AA preserved → tokens copied verbatim; Task 9 step 3 ✓

**Placeholder scan:** none — full code for preset, guardrail, package.json, CI; hygiene files have full content or a named exact-source to copy (LICENSE/CoC from wcag-explainer).

**Type/name consistency:** token names (`--matcha-tint-border`, `--yolk-tint-text`) introduced in Task 2 and consumed in Task 4 preset + tests match. `node --test` used with no dir arg throughout (Node-24-safe). Preset is ESM `export default`; consumer + test import it as ESM — consistent.

**Note:** a Pages **deploy workflow** isn't needed (legacy branch-serve serves `index.html` from root, like a11y). Creating the GitHub repo + enabling Pages happens at the finishing step (outward action — confirm with user).
