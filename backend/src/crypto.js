import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

/** AES-256-GCM for columns that hold raw text or secrets. Format: v1.iv.tag.ciphertext (base64url). */
export function createVault(keyB64) {
  const key = keyB64 ? Buffer.from(keyB64, 'base64') : null;
  if (key && key.length !== 32) throw new Error('DATA_KEY must be 32 bytes, base64 encoded');
  return {
    enabled: Boolean(key),
    seal(plain) {
      if (plain == null) return null;
      if (!key) return String(plain);
      const iv = randomBytes(12);
      const c = createCipheriv('aes-256-gcm', key, iv);
      const ct = Buffer.concat([c.update(String(plain), 'utf8'), c.final()]);
      return ['v1', iv, c.getAuthTag(), ct].map((x) => (Buffer.isBuffer(x) ? x.toString('base64url') : x)).join('.');
    },
    open(sealed) {
      if (sealed == null) return null;
      if (!key || !String(sealed).startsWith('v1.')) return String(sealed);
      const [, iv, tag, ct] = String(sealed).split('.').map((x, i) => (i ? Buffer.from(x, 'base64url') : x));
      const d = createDecipheriv('aes-256-gcm', key, iv);
      d.setAuthTag(tag);
      return Buffer.concat([d.update(ct), d.final()]).toString('utf8');
    },
  };
}
