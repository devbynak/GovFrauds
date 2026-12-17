import { describe, expect, it } from 'vitest';
import { regions } from './geo';
import { binFor, mapShapes, regionsWithoutShape } from './mapData';

describe('map data', () => {
  it('maps every shape onto a known region', () => {
    for (const s of mapShapes) expect(regions.some((r) => r.slug === s.slug), s.id).toBe(true);
  });
  it('merges the two old Dadra and Daman shapes into one union territory', () => {
    const merged = mapShapes.filter((s) => s.slug === 'dadra-and-nagar-haveli-and-daman-and-diu');
    expect(merged).toHaveLength(2);
  });
  it('lists the regions the map cannot draw (so the table can say so)', () => {
    expect(regionsWithoutShape.map((r) => r.slug)).toEqual(['ladakh']);
  });
  it('bins counts relative to the maximum', () => {
    expect(binFor(0, 10)).toBe(0);
    expect(binFor(1, 10)).toBe(1);
    expect(binFor(5, 10)).toBe(2);
    expect(binFor(10, 10)).toBe(4);
    expect(binFor(3, 0)).toBe(0);
  });
});
