'use client';
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon, type IconName } from './Icon';

type ToastTone = 'info' | 'success' | 'warning' | 'danger';
interface ToastItem { id: number; tone: ToastTone; title: string; body?: string }
interface ToastApi { show: (t: Omit<ToastItem, 'id'>) => void }

const Ctx = createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
  const v = useContext(Ctx);
  if (!v) throw new Error('useToast must be used inside <ToastProvider>');
  return v;
}

const toneStyle: Record<ToastTone, { box: string; icon: IconName }> = {
  info: { box: 'border-info', icon: 'info' },
  success: { box: 'border-success', icon: 'check' },
  warning: { box: 'border-warning', icon: 'alert' },
  danger: { box: 'border-danger', icon: 'alert' },
};

/**
 * Toasts are polite live messages. Errors and warnings stay until dismissed so nobody
 * misses them; info and success clear after 7 seconds.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(1);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((xs) => xs.filter((x) => x.id !== id));
  }, []);

  const show = useCallback((t: Omit<ToastItem, 'id'>) => {
    const id = next.current++;
    setItems((xs) => [...xs.slice(-3), { ...t, id }]);
    if (t.tone === 'info' || t.tone === 'success') {
      timers.current.set(id, setTimeout(() => dismiss(id), 7000));
    }
  }, [dismiss]);

  const api = useMemo(() => ({ show }), [show]);

  return (
    <Ctx.Provider value={api}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-2 p-4"
      >
        {items.map((t) => (
          <div
            key={t.id}
            role={t.tone === 'danger' ? 'alert' : 'status'}
            className={cn('pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-md border-2 bg-surface p-4 shadow-lg motion-safe:animate-rise-in', toneStyle[t.tone].box)}
          >
            <Icon name={toneStyle[t.tone].icon} className="mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-ink">{t.title}</p>
              {t.body ? <p className="text-sm text-muted">{t.body}</p> : null}
            </div>
            <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(t.id)} className="-m-2 inline-flex min-h-tap min-w-tap items-center justify-center rounded-md text-muted hover:text-ink">
              <Icon name="x" size={18} />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
