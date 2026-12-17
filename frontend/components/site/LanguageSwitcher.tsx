/**
 * Prominent language chooser. Only English is switchable until translations ship (Phase G),
 * and the others say so plainly instead of pretending to work.
 */
const languages = [
  { code: 'en', label: 'English', ready: true },
  { code: 'hi', label: 'हिन्दी', ready: false },
  { code: 'ml', label: 'മലയാളം', ready: false },
  { code: 'ta', label: 'தமிழ்', ready: false },
  { code: 'bn', label: 'বাংলা', ready: false },
  { code: 'te', label: 'తెలుగు', ready: false },
  { code: 'mr', label: 'मराठी', ready: false },
];

export function LanguageSwitcher() {
  return (
    <nav aria-label="Language">
      <ul className="flex flex-wrap items-center gap-2">
        {languages.map((l) => (
          <li key={l.code}>
            {l.ready ? (
              <span lang={l.code} aria-current="true" className="inline-flex min-h-tap items-center rounded-full border-2 border-accent bg-accent-soft px-4 font-semibold text-ink">{l.label}</span>
            ) : (
              <span lang={l.code} aria-disabled="true" className="inline-flex min-h-tap items-center gap-2 rounded-full border border-border-strong px-4 text-muted">
                {l.label}<span className="text-xs">(coming soon)</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
