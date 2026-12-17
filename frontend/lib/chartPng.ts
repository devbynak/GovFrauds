/**
 * Draws a bar chart onto a canvas and returns a PNG. Bars carry a diagonal texture and direct
 * value labels so the picture still works printed in black and white. Sample data gets a
 * watermark and a label baked into the image, so it cannot be shared as if real (rule 6).
 */
export interface PngChart { title: string; rows: { label: string; value: number }[]; sample: boolean; source: string }

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();

export async function renderBarChartPng({ title, rows, sample, source }: PngChart): Promise<Blob> {
  const W = 1200, pad = 48, rowH = 56, head = 110, foot = 70;
  const H = head + rows.length * rowH + foot;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  if (!g) throw new Error('Canvas is not available');
  const [bg, ink, muted, bar, line, warn] = ['surface', 'text', 'text-muted', 'chart-1', 'border-strong', 'warning'].map(css);
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = ink; g.font = '700 34px system-ui, sans-serif'; g.fillText(title, pad, 60);
  if (sample) { g.fillStyle = warn; g.font = '700 22px system-ui, sans-serif'; g.fillText('SAMPLE DATA', pad, 92); }
  const labelW = 360, max = Math.max(1, ...rows.map((r) => r.value)), trackW = W - pad * 2 - labelW - 90;
  rows.forEach((r, i) => {
    const y = head + i * rowH, w = Math.max(4, (r.value / max) * trackW);
    g.fillStyle = ink; g.font = '600 24px system-ui, sans-serif'; g.textBaseline = 'middle';
    g.fillText(r.label.length > 26 ? `${r.label.slice(0, 25)}...` : r.label, pad, y + 20);
    g.fillStyle = bar; g.fillRect(pad + labelW, y, w, 40);
    g.save(); g.beginPath(); g.rect(pad + labelW, y, w, 40); g.clip();
    g.strokeStyle = bg; g.globalAlpha = 0.45; g.lineWidth = 3;
    for (let x = -40; x < w + 40; x += 14) { g.beginPath(); g.moveTo(pad + labelW + x, y + 40); g.lineTo(pad + labelW + x + 40, y); g.stroke(); }
    g.restore();
    g.strokeStyle = line; g.lineWidth = 2; g.strokeRect(pad + labelW, y, w, 40);
    g.fillStyle = ink; g.fillText(String(r.value), pad + labelW + w + 14, y + 20);
  });
  g.textBaseline = 'alphabetic'; g.fillStyle = muted; g.font = '400 20px system-ui, sans-serif';
  g.fillText(source, pad, H - 28);
  if (sample) {
    g.save(); g.translate(W / 2, H / 2); g.rotate(-0.2); g.globalAlpha = 0.14; g.fillStyle = warn;
    g.font = '900 150px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('SAMPLE DATA', 0, 40); g.restore();
  }
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('PNG failed'))), 'image/png'));
}
