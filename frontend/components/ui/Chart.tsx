'use client';
import { useId, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { toCsv } from '@/lib/csv';
import { renderBarChartPng } from '@/lib/chartPng';
import type { ChartPattern } from '@/lib/theme';
import { SampleDataLabel } from './Badge';
import { Button } from './Button';
import { Icon } from './Icon';
import { Table, TBody, Td, Th, THead, Tr } from './Table';

/** Series style: a colour token plus a texture, so series differ without colour. */
export interface ChartSeries { name: string; color: 1 | 2 | 3 | 4 | 5; pattern: ChartPattern }

export function patternStyle(s: Pick<ChartSeries, 'color' | 'pattern'>): CSSProperties {
  const bg = `var(--chart-${s.color})`;
  const line = 'color-mix(in srgb, var(--surface) 70%, transparent)';
  const images: Record<ChartPattern, string | undefined> = {
    solid: undefined,
    diagonal: `repeating-linear-gradient(45deg, ${line} 0 2px, transparent 2px 7px)`,
    horizontal: `repeating-linear-gradient(0deg, ${line} 0 2px, transparent 2px 6px)`,
    dots: `radial-gradient(${line} 1.5px, transparent 1.6px)`,
    cross: `repeating-linear-gradient(45deg, ${line} 0 2px, transparent 2px 8px), repeating-linear-gradient(-45deg, ${line} 0 2px, transparent 2px 8px)`,
  };
  return { backgroundColor: bg, backgroundImage: images[s.pattern], backgroundSize: s.pattern === 'dots' ? '8px 8px' : undefined };
}

export function ChartLegend({ series }: { series: ChartSeries[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Legend">
      {series.map((s) => (
        <li key={s.name} className="inline-flex items-center gap-2">
          <span aria-hidden className="h-4 w-6 rounded-sm border border-border-strong" style={patternStyle(s)} />
          {s.name}
        </li>
      ))}
    </ul>
  );
}

export interface ChartFrameProps {
  title: string;
  /** One sentence that states what the chart shows, for everyone. */
  summary: string;
  /** True while data is sample data: adds the label and watermark (CLAUDE.md rule 6). */
  sample?: boolean;
  /** Source or method line. */
  source?: string;
  csv?: { headers: string[]; rows: (string | number)[][]; filename: string };
  /** Adds a PNG download drawn from these rows. */
  png?: { rows: { label: string; value: number }[]; filename: string };
  children: ReactNode;
}

/** Wraps any chart in a figure with caption, summary, sample label, watermark and CSV download. */
export function ChartFrame({ title, summary, sample, source, csv, png, children }: ChartFrameProps) {
  const sumId = useId();
  const download = () => {
    if (!csv) return;
    const blob = new Blob([toCsv(csv.headers, csv.rows)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = csv.filename;
    a.click();
    URL.revokeObjectURL(url);
  };
  const downloadPng = async () => {
    if (!png) return;
    const blob = await renderBarChartPng({ title, rows: png.rows, sample: Boolean(sample), source: source ?? '' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = png.filename; a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <figure className="relative overflow-hidden rounded-lg border border-border bg-surface p-5" aria-describedby={sumId}>
      <figcaption className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <span className="text-lg font-semibold text-ink">{title}</span>
        {sample ? <SampleDataLabel /> : null}
      </figcaption>
      <p id={sumId} className="mb-4 text-sm text-muted">{summary}</p>
      <div className="relative">
        {children}
        {sample ? (
          <div aria-hidden className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden">
            <span className="-rotate-12 whitespace-nowrap text-3xl font-black uppercase tracking-widest text-warning opacity-15 md:text-5xl">
              Sample data
            </span>
          </div>
        ) : null}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>{source}</span>
        <span className="flex gap-1">
          {png ? <Button variant="ghost" onClick={() => void downloadPng()} className="min-h-tap text-xs"><Icon name="download" size={16} /> PNG</Button> : null}
          {csv ? <Button variant="ghost" onClick={download} className="min-h-tap text-xs"><Icon name="download" size={16} /> CSV</Button> : null}
        </span>
      </div>
    </figure>
  );
}

export interface BarDatum { label: string; values: number[] }

/**
 * Horizontal bars with texture, direct value labels and a built-in text alternative.
 * One series by default; pass several for grouped bars.
 */
export function BarChart({
  data, series, unit = '', label,
}: { data: BarDatum[]; series: ChartSeries[]; unit?: string; label: string }) {
  const max = Math.max(1, ...data.flatMap((d) => d.values));
  return (
    <div>
      {series.length > 1 ? <div className="mb-3"><ChartLegend series={series} /></div> : null}
      <div role="img" aria-label={`${label}. Full values are in the table below.`} className="flex flex-col gap-4">
        {data.map((d) => (
          <div key={d.label} className="grid grid-cols-[minmax(0,8rem)_1fr] items-center gap-3 md:grid-cols-[minmax(0,11rem)_1fr]">
            <span className="text-sm font-medium text-ink">{d.label}</span>
            <div className="flex flex-col gap-1">
              {d.values.map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className={cn('h-5 rounded-sm border border-border-strong')}
                    style={{ width: `${Math.max(2, (v / max) * 100)}%`, ...patternStyle(series[i]) }}
                  />
                  <span className="text-sm font-semibold tabular-nums text-ink">{v}{unit}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <details className="mt-4">
        <summary className="inline-flex min-h-tap cursor-pointer items-center text-sm font-semibold text-accent">View data as a table</summary>
        <div className="mt-2">
          <Table caption={`${label}: data`} hideCaption>
            <THead><Tr><Th>Category</Th>{series.map((s) => <Th key={s.name}>{s.name}</Th>)}</Tr></THead>
            <TBody>
              {data.map((d) => (
                <Tr key={d.label}><Th scope="row" className="font-medium">{d.label}</Th>{d.values.map((v, i) => <Td key={i} className="tabular-nums">{v}{unit}</Td>)}</Tr>
              ))}
            </TBody>
          </Table>
        </div>
      </details>
    </div>
  );
}

/** Tiny trend line. Always labelled with first, last, low and high values in text. */
export function Sparkline({ points, label, width = 240, height = 56 }: { points: number[]; label: string; width?: number; height?: number }) {
  if (points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const pad = 4;
  const xy = points.map((p, i) => [pad + (i / (points.length - 1)) * (width - pad * 2), height - pad - ((p - min) / span) * (height - pad * 2)] as const);
  const last = xy[xy.length - 1];
  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={height}
        role="img"
        aria-label={`${label}: from ${points[0]} to ${points[points.length - 1]}, low ${min}, high ${max}`}
        preserveAspectRatio="none"
      >
        <polyline fill="none" stroke="var(--chart-1)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={xy.map((p) => p.join(',')).join(' ')} />
        <rect x={last[0] - 4} y={last[1] - 4} width="8" height="8" fill="var(--chart-1)" />
      </svg>
      <p className="mt-1 flex justify-between text-xs tabular-nums text-muted">
        <span>Start {points[0]}</span><span>Low {min}</span><span>High {max}</span><span>Now {points[points.length - 1]}</span>
      </p>
    </div>
  );
}
