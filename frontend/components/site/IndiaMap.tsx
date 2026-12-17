'use client';
import Link from 'next/link';
import { useId, useState } from 'react';
import { SampleDataLabel } from '@/components/ui/Badge';
import { binFor, binMix, mapShapes, mapViewBox } from '@/lib/mapData';
import { cn } from '@/lib/cn';

interface Props {
  /** Published report count per region slug. */
  counts: Record<string, number>;
  sample?: boolean;
  /** Smaller, for the home page teaser. */
  compact?: boolean;
}

const fillFor = (bin: number) => (bin === 0 ? 'url(#nodata)' : `color-mix(in srgb, var(--chart-1) ${binMix[bin]}%, var(--surface))`);
const plural = (n: number) => `${n} published ${n === 1 ? 'report' : 'reports'}`;

/**
 * Choropleth of states and union territories. Every region is a real link (keyboard and touch),
 * has a text label with its count, and regions with no reports are textured, not just pale.
 * The table on the page is the full text alternative.
 */
export function IndiaMap({ counts, sample, compact }: Props) {
  const id = useId();
  const [active, setActive] = useState<{ name: string; count: number } | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const max = Math.max(0, ...Object.values(counts));
  const legend = [1, 2, 3, 4].map((b) => ({ b, from: Math.floor(((b - 1) / 4) * max) + 1, to: Math.ceil((b / 4) * max) }));

  return (
    <div className="relative">
      <a href="#table" className="sr-only focus:not-sr-only focus:mb-2 focus:inline-block">Skip the map and go to the table of reports</a>
      <div className={cn('relative mx-auto w-full', compact ? 'max-w-sm' : 'max-w-xl')}>
        <svg viewBox={mapViewBox} role="group" aria-label="Map of India: published reports by state and union territory" className="h-auto w-full" onMouseLeave={() => { setActive(null); setPos(null); }}>
          <defs>
            <pattern id="nodata" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="var(--surface-2)" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="var(--border-strong)" strokeWidth="1.2" />
            </pattern>
          </defs>
          {mapShapes.map((s) => {
            const count = counts[s.slug] ?? 0;
            const bin = binFor(count, max);
            return (
              <Link key={s.id} href={`/states/${s.slug}`} aria-label={`${s.name}: ${plural(count)}`}
                onFocus={() => setActive({ name: s.name, count })} onBlur={() => setActive(null)}
                onMouseEnter={() => setActive({ name: s.name, count })}
                onMouseMove={(e) => { const r = e.currentTarget.closest('svg')?.getBoundingClientRect(); if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top }); }}>
                <path d={s.path} fill={fillFor(bin)} stroke="var(--bg)" strokeWidth="1.2" className="cursor-pointer outline-none transition-opacity hover:opacity-80 focus-visible:stroke-[var(--focus)] focus-visible:[stroke-width:3.5]" />
              </Link>
            );
          })}
        </svg>
        {active && pos ? (
          <div aria-hidden className="pointer-events-none absolute z-10 rounded-md bg-ink px-3 py-2 text-xs font-semibold text-bg shadow-md" style={{ left: Math.min(pos.x + 12, 9999), top: pos.y + 12 }}>
            {active.name}: {plural(active.count)}
          </div>
        ) : null}
        {sample ? (
          <div aria-hidden className="pointer-events-none absolute inset-0 flex select-none items-center justify-center">
            <span className="-rotate-12 text-2xl font-black uppercase tracking-widest text-warning opacity-15 md:text-4xl">Sample data</span>
          </div>
        ) : null}
      </div>
      <p className="mt-3 min-h-6 text-center text-sm font-semibold text-ink" role="status" aria-live="polite">
        {active ? `${active.name}: ${plural(active.count)}` : compact ? '' : 'Hover or focus a region to see its count. Select it to open its page.'}
      </p>
      {!compact ? (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
          {sample ? <SampleDataLabel /> : null}
          <span className="inline-flex items-center gap-2"><svg width="22" height="16" aria-hidden><rect width="22" height="16" fill="url(#nodata)" stroke="var(--border-strong)" /></svg>No reports</span>
          {max > 0 ? legend.map((l) => (
            <span key={l.b} className="inline-flex items-center gap-2">
              <span aria-hidden className="inline-block h-4 w-[22px] border border-border-strong" style={{ background: fillFor(l.b) }} />
              {l.from === l.to ? l.to : `${l.from} to ${l.to}`}
            </span>
          )) : null}
        </div>
      ) : null}
    </div>
  );
}
