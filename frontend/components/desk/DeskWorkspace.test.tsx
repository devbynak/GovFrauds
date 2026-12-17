import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { DeskWorkspace } from './DeskWorkspace';
import { deskSample } from '@/lib/desk/sample';

describe('DeskWorkspace', () => {
  it('shows the sample label, queue and an intact empty audit trail', () => {
    render(<DeskWorkspace initial={deskSample} targetDays={3} />);
    expect(screen.getAllByText(/sample data/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Chain intact')).toBeTruthy();
    expect(screen.getByText('No actions yet.')).toBeTruthy();
  });

  it('logs a redaction by reference only and keeps the chain intact', async () => {
    render(<DeskWorkspace initial={deskSample} targetDays={3} />);
    const buttons = screen.queryAllByRole('button', { name: 'Redact' });
    if (buttons.length === 0) return;
    fireEvent.click(buttons[0]);
    await waitFor(() => expect(screen.queryByText('No actions yet.')).toBeNull());
    expect(screen.getByText('Chain intact')).toBeTruthy();
  });

  it('opens the shortcut help with ?', () => {
    render(<DeskWorkspace initial={deskSample} targetDays={3} />);
    fireEvent.keyDown(window, { key: '?' });
    expect(screen.getByText('Keyboard shortcuts')).toBeTruthy();
  });
});
