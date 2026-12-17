/**
 * Removes hidden data (GPS place, time, phone model, serial numbers) from a photo by drawing it
 * onto a canvas and encoding a fresh file. Only pixels survive. Runs in the browser, in memory,
 * before anything is sent. The server strips again in Phase D as a second line of defence.
 */
const MAX_EDGE = 2000;

export async function stripImageMetadata(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not process the photo in this browser.');
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, type, 0.9));
  canvas.width = canvas.height = 0;
  if (!blob) throw new Error('Could not process the photo in this browser.');
  return blob;
}
