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

test('preset exposes semantic status colors mapped to variables', () => {
  const c = preset.theme.extend.colors;
  assert.equal(c.ok.DEFAULT, 'var(--ok)');
  assert.equal(c.bad.bg, 'var(--bad-bg)');
  assert.equal(c.warn.DEFAULT, 'var(--warn)');
  assert.equal(c.neutral.border, 'var(--neutral-border)');
});

test('preset exposes the three workhorse font families as variables', () => {
  const f = preset.theme.extend.fontFamily;
  assert.equal(f.serif, 'var(--serif)');
  assert.equal(f.sans, 'var(--sans)');
  assert.equal(f.mono, 'var(--mono)');
});
