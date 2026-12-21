import net from 'node:net';

/** ClamAV clamd INSTREAM client. Resolves true if clean, false if a signature matched, rejects on trouble. */
export function clamdScan(buf, { host, port, timeoutMs = 15000 }) {
  return new Promise((resolve, reject) => {
    const sock = net.connect({ host, port });
    let out = '';
    sock.setTimeout(timeoutMs, () => { sock.destroy(); reject(new Error('av_timeout')); });
    sock.on('error', reject);
    sock.on('data', (d) => { out += d.toString(); });
    sock.on('close', () => {
      if (/OK\0?$/.test(out.trim())) resolve(true);
      else if (/FOUND/.test(out)) resolve(false);
      else reject(new Error('av_unexpected'));
    });
    sock.write('zINSTREAM\0');
    for (let i = 0; i < buf.length; i += 65536) {
      const chunk = buf.subarray(i, i + 65536);
      const len = Buffer.alloc(4); len.writeUInt32BE(chunk.length);
      sock.write(len); sock.write(chunk);
    }
    sock.end(Buffer.alloc(4));
  });
}

/**
 * Returns { available, scan }. With avMode off nothing is scanned and `available` is false, which
 * production treats as "uploads closed" rather than letting unscanned files in.
 */
export function createScanner(config, override) {
  if (override) return { available: true, scan: override };
  if (config.avMode === 'clamd') return { available: true, scan: (b) => clamdScan(b, { host: config.clamdHost, port: config.clamdPort }) };
  return { available: !config.production, scan: async () => true };
}
