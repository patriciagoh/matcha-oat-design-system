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

// Strip CSS/JS comments from a line so documented hexes (e.g. `/* was #6E8B57 */`)
// don't trip the check.
const stripComments = (line) => line.replace(/\/\*.*?\*\//g, "").replace(/\/\/.*$/, "");

for (const file of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    const code = stripComments(line);
    const hex = code.match(HEX);
    if (hex) violations.push(`${file}:${i + 1}  raw color "${hex[0]}" — use a token`);
    // Flag a font-family only when it names a literal font (a quoted family) and
    // isn't sourced from a token. Keyword values (inherit/initial/unset/sans-serif/
    // monospace/system-ui…) are unquoted and legitimately need no token.
    if (/font-family\s*:/i.test(code) && /["']/.test(code) && !/var\(--/.test(code)) {
      violations.push(`${file}:${i + 1}  raw font-family — use var(--serif|--sans|--mono)`);
    }
  });
}

if (violations.length) {
  console.error("Hardcoded design values found (use matcha-oat-design-system tokens):\n" + violations.join("\n"));
  process.exit(1);
}
console.log(`OK — no raw design values in ${files.length} file(s).`);
