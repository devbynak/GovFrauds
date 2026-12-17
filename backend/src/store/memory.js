import { buildEntry } from '../audit.js';

/**
 * Store interface used by the routes. The Postgres version (store/pg.js) has the same shape.
 * Reports hold the received DAY only (YYYY-MM-DD), never a timestamp, and never an address or agent.
 */
export function createMemoryStore() {
  const reports = new Map();
  const audit = [];
  const users = new Map();
  let n = 0;
  return {
    async addReport(r) {
      n += 1;
      const ref = `R-${String(n).padStart(6, '0')}`;
      reports.set(ref, { ref, ...r, status: 'open', approvals: [], redactions: [], clustered: false, assignedTo: null });
      return ref; // internal only, never returned to the reporter (rule 3)
    },
    async getReport(ref) { return reports.get(ref) ?? null; },
    async saveReport(r) { reports.set(r.ref, r); },
    async listReports(filter = () => true) { return [...reports.values()].filter(filter); },
    async appendAudit(entry) {
      const e = buildEntry(audit.at(-1), entry);
      audit.push(e);
      return e;
    },
    async auditLog() { return [...audit]; },
    async addUser(u) { users.set(u.email, u); },
    async getUser(email) { return users.get(email) ?? null; },
    async purgeRaw(ref) { const r = reports.get(ref); if (r) r.raw = null; },
  };
}
