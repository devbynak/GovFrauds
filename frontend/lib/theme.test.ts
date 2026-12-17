import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allTokenNames, colorTokens } from './theme';

const css = readFileSync(join(__dirname, '../app/tokens.css'), 'utf8');

/** Pull `--name: value;` pairs out of the block that starts at `selector`. */
function block(selector: string): Record<string, string> {
  const start = css.indexOf(selector);
  expect(start, `selector ${selector}`).toBeGreaterThan(-1);
  const open = css.indexOf('{', start);
  let depth = 0;
  let end = open;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  const out: Record<string, string> = {};
  for (const m of css.slice(open, end).matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

const light = block(':root {');
const dark = block(":root[data-theme='dark']");
const darkMedia = block(":root:not([data-theme='light'])");

function lum(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe('tokens', () => {
  it('declares every token named in lib/theme.ts', () => {
    const missing = allTokenNames.filter((n) => !(n in light));
    expect(missing).toEqual([]);
  });

  it('overrides every colour token in dark mode, in both dark selectors, identically', () => {
    const colours = Object.values(colorTokens).flat();
    expect(colours.filter((n) => !(n in dark))).toEqual([]);
    for (const n of colours) expect(darkMedia[n], n).toBe(dark[n]);
  });

  const pairs: [string, string][] = [
    ['text', 'bg'], ['text', 'surface'], ['text-muted', 'bg'], ['text-muted', 'surface'], ['text-muted', 'surface-2'],
    ['on-accent', 'accent'], ['on-accent', 'accent-hover'], ['accent', 'bg'], ['accent', 'surface'], ['accent', 'accent-soft'],
    ['success', 'success-soft'], ['warning', 'warning-soft'], ['danger', 'danger-soft'], ['info', 'info-soft'],
    ['danger', 'surface'], ['on-sev-1', 'sev-1'], ['on-sev-2', 'sev-2'], ['on-sev-3', 'sev-3'], ['on-sev-4', 'sev-4'],
  ];
  for (const [name, theme] of [['light', light], ['dark', dark]] as const) {
    it(`meets WCAG AA text contrast (4.5:1) in ${name} mode`, () => {
      const fails = pairs
        .map(([fg, bg]) => [fg, bg, contrast(theme[fg], theme[bg])] as const)
        .filter(([, , c]) => c < 4.5);
      expect(fails).toEqual([]);
    });

    it(`keeps focus ring and field borders at 3:1 against the page in ${name} mode`, () => {
      expect(contrast(theme['focus'], theme['bg'])).toBeGreaterThanOrEqual(3);
      expect(contrast(theme['border-strong'], theme['surface'])).toBeGreaterThanOrEqual(3);
    });
  }

  it('orders severity by lightness so it reads without colour (light: darker is worse, dark: lighter is worse)', () => {
    const l = ['sev-1', 'sev-2', 'sev-3', 'sev-4'].map((k) => lum(light[k]));
    const d = ['sev-1', 'sev-2', 'sev-3', 'sev-4'].map((k) => lum(dark[k]));
    expect([...l].sort((a, b) => b - a)).toEqual(l);
    expect([...d].sort((a, b) => a - b)).toEqual(d);
  });
});
