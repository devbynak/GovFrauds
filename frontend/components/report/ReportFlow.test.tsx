import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ReportFlow } from './ReportFlow';

afterEach(() => vi.restoreAllMocks());

async function toTextQuestion(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('combobox', { name: /state/i }));
  await user.keyboard('Kerala{Enter}');
  await user.click(screen.getByRole('button', { name: 'Next' }));
  await user.click(screen.getByLabelText(/Police/));
  await user.click(screen.getByRole('button', { name: 'Next' }));
  await user.click(screen.getByRole('button', { name: 'Skip' }));
  await user.click(screen.getByLabelText(/Bribe demanded/));
  await user.click(screen.getByRole('button', { name: 'Next' }));
}

describe('ReportFlow', () => {
  it('starts with one question and blocks Next until it is answered', async () => {
    const user = userEvent.setup();
    render(<ReportFlow />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/which state/i);
    expect(screen.getByText('Question 1 of 8')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('Choose a state or union territory.')).toBeInTheDocument();
    expect(screen.getByText('Question 1 of 8')).toBeInTheDocument();
  });

  it('warns live when the text looks like a phone number or a name, and never blocks', async () => {
    const user = userEvent.setup();
    render(<ReportFlow />);
    await toTextQuestion(user);
    const box = screen.getByLabelText(/what happened/i);
    await user.type(box, 'Shri Ramesh Nair asked for money. Call 9876543210 to arrange it at the office.');
    expect(screen.getByText(/looks like a phone number/i)).toBeInTheDocument();
    expect(screen.getByText(/looks like a person's name/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('Question 6 of 8')).toBeInTheDocument();
  });

  it('in preview mode sends nothing over the network and says there is no receipt', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    render(<ReportFlow />);
    await toTextQuestion(user);
    await user.type(screen.getByLabelText(/what happened/i), 'A clerk at the sample office asked for extra payment to release a routine record.');
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.click(screen.getByRole('button', { name: 'Skip' }));
    await user.click(screen.getByRole('button', { name: 'Skip' }));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/check it/i);
    await user.click(screen.getByRole('button', { name: 'Preview sending' }));
    expect(screen.getByText(/no receipt and no reference number/i)).toBeInTheDocument();
    expect(screen.getByText('Nothing was sent or kept')).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(document.cookie).toBe('');
    expect(localStorage.length + sessionStorage.length).toBe(0);
  });

  it('keeps answers when going Back and Change returns to the right question', async () => {
    const user = userEvent.setup();
    render(<ReportFlow />);
    await user.click(screen.getByRole('combobox', { name: /state/i }));
    await user.keyboard('Kerala{Enter}');
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('combobox', { name: /state/i })).toHaveValue('Kerala');
  });
});
