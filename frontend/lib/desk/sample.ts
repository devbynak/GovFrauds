/**
 * SAMPLE desk queue. Fictional. Phone number, email and plate are dummy values so the
 * identifier detector has something to show. Ages are whole days (rule 2).
 */
import type { DeskItem } from './workflow';

export const deskSample: DeskItem[] = [
  { ref: 'SMP-D101', category: 'Bribe demanded', severity: 2, stateSlug: 'kerala', officeSlug: 'revenue', ageDays: 1, clustered: false, redactions: [], status: 'open', approvals: [],
    raw: 'I went to the sample taluk office for a land record copy. Shri Ramesh Nair at the counter said it would take weeks unless I paid extra. He gave a number, 98765 43210, to arrange it.' },
  { ref: 'SMP-D102', category: 'Extortion', severity: 4, stateSlug: 'uttar-pradesh', officeSlug: 'police', ageDays: 4, clustered: true, redactions: [], status: 'open', approvals: [],
    raw: 'At a sample roadside check the vehicle KL 07 AB 1234 was stopped and money was demanded to let it pass. This has happened to several drivers on the same road.' },
  { ref: 'SMP-D103', category: 'Funds misused', severity: 3, stateSlug: 'maharashtra', officeSlug: 'municipal', ageDays: 2, clustered: false, redactions: [], status: 'open', approvals: [],
    raw: 'A drain repair was paid for by the sample municipal body but nothing was built. Contact me at sample@example.org if you need photos of the empty site.' },
  { ref: 'SMP-D104', category: 'Favouritism in services', severity: 2, stateSlug: 'karnataka', officeSlug: 'transport', ageDays: 0, clustered: false, redactions: [], status: 'open', approvals: [],
    raw: 'Licence test slots at the sample regional office go first to people who come through an agent. Others wait months.' },
  { ref: 'SMP-D105', category: 'Fake documents', severity: 1, stateSlug: 'tamil-nadu', officeSlug: 'education', ageDays: 3, clustered: false, redactions: [], status: 'open', approvals: [],
    raw: 'A scholarship form at the sample education office was accepted with an altered income certificate.' },
];
