import sharp from 'sharp';

const TYPES = [
  ['jpeg', (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff],
  ['png', (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))],
  ['webp', (b) => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP'],
];

/** Decides the type from the bytes, never from the file name or the declared type. */
export function sniff(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  return TYPES.find(([, f]) => f(buf))?.[0] ?? null;
}

/**
 * Re-encodes the image so EXIF, GPS, XMP, ICC and any trailing data are dropped. Orientation is
 * applied first so the picture still looks right. Throws on anything that is not a real image.
 */
export async function stripMetadata(buf) {
  const type = sniff(buf);
  if (!type) throw new Error('unsupported_type');
  const img = sharp(buf, { limitInputPixels: 50_000_000, failOn: 'error' }).rotate();
  const out = await img.toFormat(type).toBuffer(); // no withMetadata(): nothing is carried over
  return { buf: out, type };
}
