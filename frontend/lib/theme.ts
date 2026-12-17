/**
 * Typed mirror of app/tokens.css. Components use Tailwind classes backed by the CSS
 * variables; this file exists for code that needs the names (charts, styleguide, tests).
 * lib/theme.test.ts fails if a token here is missing from tokens.css, and checks contrast.
 */

export const colorTokens = {
  surfaces: ['bg', 'surface', 'surface-2', 'border', 'border-strong', 'text', 'text-muted'],
  accent: ['accent', 'accent-hover', 'accent-soft', 'on-accent', 'focus'],
  status: [
    'success', 'success-soft', 'warning', 'warning-soft',
    'danger', 'danger-soft', 'info', 'info-soft',
  ],
  severity: [
    'sev-1', 'sev-2', 'sev-3', 'sev-4', 'on-sev-1', 'on-sev-2', 'on-sev-3', 'on-sev-4',
  ],
  chart: ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-grid'],
} as const;

export const spacingTokens = [
  'space-0', 'space-px', 'space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6',
  'space-8', 'space-10', 'space-12', 'space-16', 'space-20', 'space-24',
] as const;

export const radiusTokens = ['radius-sm', 'radius-md', 'radius-lg', 'radius-full'] as const;
export const shadowTokens = ['shadow-sm', 'shadow-md', 'shadow-lg'] as const;
export const fontSizeTokens = [
  'font-size-xs', 'font-size-sm', 'font-size-base', 'font-size-lg', 'font-size-xl',
  'font-size-2xl', 'font-size-3xl', 'font-size-4xl', 'font-size-5xl',
] as const;

export const allTokenNames: readonly string[] = [
  ...Object.values(colorTokens).flat(),
  ...spacingTokens,
  ...radiusTokens,
  ...shadowTokens,
  ...fontSizeTokens,
  'font-sans', 'font-serif', 'font-mono', 'leading-tight', 'leading-snug', 'leading-body',
  'leading-indic', 'ease', 'duration-fast', 'duration-base', 'duration-slow', 'container', 'tap',
];

export type TokenName = (typeof allTokenNames)[number];

/** Reference a token in inline SVG attributes or canvas code: cssVar('chart-1'). */
export const cssVar = (name: string): string => `var(--${name})`;

/**
 * Severity never relies on colour alone: each level has a word, a shape and a short
 * description. Words are English keys here; the UI translates them (Phase G).
 */
export type Severity = 1 | 2 | 3 | 4;
export const severityScale: Record<Severity, { key: string; label: string; shape: 'circle' | 'triangle' | 'square' | 'diamond' }> = {
  1: { key: 'low', label: 'Low', shape: 'circle' },
  2: { key: 'moderate', label: 'Moderate', shape: 'triangle' },
  3: { key: 'high', label: 'High', shape: 'square' },
  4: { key: 'critical', label: 'Critical', shape: 'diamond' },
};

/** Texture patterns paired with chart colours so series are separable without colour. */
export const chartPatterns = ['solid', 'diagonal', 'dots', 'cross', 'horizontal'] as const;
export type ChartPattern = (typeof chartPatterns)[number];

export const breakpoints = { sm: 480, md: 768, lg: 1024, xl: 1280, '2xl': 1536 } as const;
