import { officeTypes } from '../offices';
import { regionBySlug } from '../geo';

export const categories = [
  { value: 'Bribe demanded', description: 'Someone asked for money or a favour for a service.' },
  { value: 'Funds misused', description: 'Public money was spent wrongly or not spent as recorded.' },
  { value: 'Fake documents', description: 'Forged, altered or wrongly issued papers.' },
  { value: 'Favouritism in services', description: 'Some people served first or better because of who they know or pay.' },
  { value: 'Extortion', description: 'Threats or pressure to make someone pay.' },
] as const;

export interface EvidenceFile { id: string; name: string; blob: Blob; previewUrl: string }

export interface ReportDraft {
  state: string | null;
  office: string;
  officeName: string;
  category: string;
  text: string;
  when: string;
  files: EvidenceFile[];
}

export const emptyDraft: ReportDraft = { state: null, office: '', officeName: '', category: '', text: '', when: '', files: [] };

export const TEXT_MIN = 40;
export const TEXT_MAX = 3000;
export const MAX_FILES = 4;
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export type QuestionId = 'state' | 'office' | 'officeName' | 'category' | 'text' | 'when' | 'evidence' | 'review';
export interface Question { id: QuestionId; step: 0 | 1 | 2 | 3; title: string; optional?: boolean }

export const steps = [
  { id: 'where', label: 'Where' },
  { id: 'what', label: 'What happened' },
  { id: 'details', label: 'Details and evidence' },
  { id: 'review', label: 'Review and send' },
];

/** One question per screen, on every screen size. */
export const questions: Question[] = [
  { id: 'state', step: 0, title: 'Which state or union territory did this happen in?' },
  { id: 'office', step: 0, title: 'What kind of office was it?' },
  { id: 'officeName', step: 0, title: 'Which office or place? (the office, not a person)', optional: true },
  { id: 'category', step: 1, title: 'What best describes what happened?' },
  { id: 'text', step: 1, title: 'Tell us what happened' },
  { id: 'when', step: 2, title: 'Roughly when did it happen?', optional: true },
  { id: 'evidence', step: 2, title: 'Do you have photos to add?', optional: true },
  { id: 'review', step: 3, title: 'Check it, then send' },
];

/** Returns a message when the answer is not acceptable, otherwise null. */
export function validate(id: QuestionId, d: ReportDraft, todayIso: string): string | null {
  switch (id) {
    case 'state': return d.state && regionBySlug(d.state) ? null : 'Choose a state or union territory.';
    case 'office': return officeTypes.some((o) => o.slug === d.office) ? null : 'Choose the kind of office.';
    case 'officeName': return d.officeName.length > 120 ? 'Please keep this under 120 characters.' : null;
    case 'category': return categories.some((c) => c.value === d.category) ? null : 'Choose the closest match.';
    case 'text':
      if (d.text.trim().length < TEXT_MIN) return `Please write at least ${TEXT_MIN} characters so a reviewer can understand it.`;
      return d.text.length > TEXT_MAX ? `Please keep it under ${TEXT_MAX} characters.` : null;
    case 'when':
      if (!d.when) return null;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d.when)) return 'Enter a valid date.';
      return d.when > todayIso ? 'That date is in the future.' : null;
    default: return null;
  }
}

export function validateFile(f: { type: string; size: number }, existing: number): string | null {
  if (existing >= MAX_FILES) return `You can add up to ${MAX_FILES} photos.`;
  if (!ACCEPTED_TYPES.includes(f.type)) return 'Only photos (JPEG, PNG or WebP) are accepted for now.';
  if (f.size > MAX_FILE_BYTES) return 'That photo is larger than 10 MB.';
  return null;
}
