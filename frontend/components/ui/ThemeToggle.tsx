'use client';
import { useState } from 'react';
import { Button } from './Button';
import { Icon } from './Icon';

type Mode = 'system' | 'light' | 'dark';

/**
 * Switches theme for this page view only. It is deliberately NOT saved to localStorage or a
 * cookie (CLAUDE.md rule 1: nothing stored on public pages). The default follows the OS setting.
 */
export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>('system');
  const apply = (m: Mode) => {
    setMode(m);
    const root = document.documentElement;
    if (m === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', m);
  };
  const order: Mode[] = ['system', 'light', 'dark'];
  const next = order[(order.indexOf(mode) + 1) % order.length];
  return (
    <Button variant="ghost" onClick={() => apply(next)} aria-label={`Colour theme: ${mode}. Switch to ${next}.`}>
      <Icon name={mode === 'dark' ? 'moon' : 'sun'} />
      <span className="text-sm capitalize">{mode}</span>
    </Button>
  );
}
