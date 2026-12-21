import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import path from 'node:path';

/**
 * Private file storage on local disk with signed, expiring URLs. Files are never served from a
 * public path. For production on Fly, mount a volume (or add an S3 compatible adapter with the
 * same four methods). Keys are random, so they say nothing about the report.
 */
export function createLocalStorage({ dir, secret }) {
  const sign = (key, exp) => createHmac('sha256', secret).update(`${key}|${exp}`).digest('base64url');
  const file = (key) => path.join(dir, key.replace(/[^A-Za-z0-9_-]/g, ''));
  return {
    async put(buf, type) {
      const key = `${randomBytes(16).toString('hex')}.${type}`;
      await mkdir(dir, { recursive: true });
      await writeFile(file(key.replace('.', '_')), buf, { mode: 0o600 });
      return key;
    },
    signedUrl(key, ttlMs = 5 * 60_000, now = Date.now()) {
      const exp = now + ttlMs;
      return `/api/files/${key}?e=${exp}&s=${sign(key, exp)}`;
    },
    verify(key, exp, sig, now = Date.now()) {
      const want = Buffer.from(sign(key, exp));
      const got = Buffer.from(String(sig));
      return Number(exp) > now && want.length === got.length && timingSafeEqual(want, got);
    },
    async read(key) { return readFile(file(key.replace('.', '_'))); },
    async remove(key) { await rm(file(key.replace('.', '_')), { force: true }); },
  };
}
