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

test('allows keyword font-family values (inherit/initial/sans-serif) — not literals', () => {
  const r = run('.a{font-family:inherit}.b{font-family:initial}.c{font-family:sans-serif}.d{font-family:monospace}');
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('ignores hexes inside comments', () => {
  const r = run('.x{ color: var(--matcha); /* was #6E8B57 */ }');
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
