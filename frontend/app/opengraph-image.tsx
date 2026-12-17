import { ImageResponse } from 'next/og';
import { brand } from '@/lib/brand';

export const alt = 'Report corruption. Stay anonymous.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#faf8f4', color: '#1c2220' }}>
        <div style={{ fontSize: 40, color: '#0b6b66', fontWeight: 700 }}>{brand.name}</div>
        <div style={{ fontSize: 84, marginTop: 24, lineHeight: 1.1, fontWeight: 700 }}>{brand.tagline}</div>
        <div style={{ fontSize: 32, marginTop: 32, color: '#4f5b57' }}>Reports are allegations, not findings.</div>
      </div>
    ),
    size,
  );
}
