import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export interface Step { id: string; label: string }

/**
 * Progress through a multi-step flow. Current step is announced with aria-current.
 * On narrow screens only the current step label shows, to keep one question per screen.
 */
export function Stepper({ steps, current, label = 'Progress' }: { steps: Step[]; current: number; label?: string }) {
  return (
    <nav aria-label={label}>
      <p className="mb-3 text-sm font-semibold text-muted md:sr-only">
        Step {current + 1} of {steps.length}: <span className="text-ink">{steps[current]?.label}</span>
      </p>
      <ol className="flex items-center gap-2">
        {steps.map((s, i) => {
          const done = i < current;
          const here = i === current;
          return (
            <li key={s.id} className="flex flex-1 items-center gap-2" aria-current={here ? 'step' : undefined}>
              <span
                className={cn(
                  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold',
                  done && 'border-accent bg-accent text-on-accent',
                  here && 'border-accent bg-accent-soft text-ink',
                  !done && !here && 'border-border-strong bg-surface text-muted',
                )}
              >
                {done ? <Icon name="check" size={16} label="Completed" /> : i + 1}
              </span>
              <span className={cn('hidden text-sm md:inline', here ? 'font-semibold text-ink' : 'text-muted')}>{s.label}</span>
              {i < steps.length - 1 ? <span aria-hidden className={cn('h-0.5 flex-1', done ? 'bg-accent' : 'bg-border')} /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
