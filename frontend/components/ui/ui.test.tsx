import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  BarChart, Button, ChartFrame, Combobox, Input, Progress, SeverityBadge, Stepper, Tabs, ToastProvider, useToast,
} from './index';

function ComboHarness() {
  const [v, setV] = useState<string | null>(null);
  return <Combobox label="State" value={v} onChange={setV} options={[{ value: 'ke', label: 'Kerala' }, { value: 'ka', label: 'Karnataka' }, { value: 'dl', label: 'Delhi' }]} />;
}

describe('Button', () => {
  it('is disabled and busy while loading', () => {
    render(<Button loading>Send</Button>);
    const b = screen.getByRole('button', { name: 'Send' });
    expect(b).toBeDisabled();
    expect(b).toHaveAttribute('aria-busy', 'true');
  });
  it('defaults to type=button so it never submits a form by accident', () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
});

describe('Input', () => {
  it('links label, hint and error', () => {
    render(<Input label="Office" hint="The office, not a person" error="Required" />);
    const input = screen.getByLabelText('Office');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const desc = input.getAttribute('aria-describedby') ?? '';
    expect(desc.split(' ')).toHaveLength(2);
    expect(document.getElementById(desc.split(' ')[1])).toHaveTextContent('Required');
  });
});

describe('Combobox', () => {
  it('filters, moves with arrows and selects with Enter', async () => {
    const user = userEvent.setup();
    render(<ComboHarness />);
    const box = screen.getByRole('combobox', { name: 'State' });
    await user.click(box);
    await user.keyboard('ka');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await user.keyboard('{Enter}');
    expect(box).toHaveValue('Karnataka');
  });
  it('closes on Escape', async () => {
    const user = userEvent.setup();
    render(<ComboHarness />);
    const box = screen.getByRole('combobox');
    await user.click(box);
    expect(box).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(box).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Tabs', () => {
  it('uses roving tabindex and arrow keys', async () => {
    const user = userEvent.setup();
    render(<Tabs label="t" items={[{ id: 'a', label: 'A', content: 'one' }, { id: 'b', label: 'B', content: 'two' }]} />);
    const [a, b] = screen.getAllByRole('tab');
    expect(a).toHaveAttribute('tabindex', '0');
    expect(b).toHaveAttribute('tabindex', '-1');
    a.focus();
    await user.keyboard('{ArrowRight}');
    expect(b).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('two');
  });
});

describe('Stepper', () => {
  it('marks the current step', () => {
    render(<Stepper steps={[{ id: 'a', label: 'Where' }, { id: 'b', label: 'What' }]} current={1} />);
    const items = screen.getAllByRole('listitem');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[0]).not.toHaveAttribute('aria-current');
  });
});

describe('Progress', () => {
  it('reports value, and omits it when indeterminate', () => {
    const { rerender } = render(<Progress label="Upload" value={40} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40');
    rerender(<Progress label="Upload" />);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
  });
});

describe('SeverityBadge', () => {
  it('always shows the word, not only a colour', () => {
    render(<SeverityBadge level={3} />);
    expect(screen.getByText('High')).toBeInTheDocument();
  });
});

describe('ChartFrame and BarChart', () => {
  const series = [{ name: 'Received', color: 1 as const, pattern: 'solid' as const }];
  it('labels sample data and offers a table alternative', () => {
    render(
      <ChartFrame title="By office" summary="Sample summary" sample>
        <BarChart label="By office" series={series} data={[{ label: 'Police', values: [4] }]} />
      </ChartFrame>,
    );
    expect(screen.getAllByText('Sample data').length).toBeGreaterThan(0);
    expect(screen.getByText('View data as a table')).toBeInTheDocument();
    const region = screen.getByRole('region', { name: 'By office: data', hidden: true });
    expect(within(region).getByText('Police')).toBeInTheDocument();
  });
  it('does not show the sample label for real data', () => {
    render(<ChartFrame title="x" summary="y"><div /></ChartFrame>);
    expect(screen.queryByText('Sample data')).toBeNull();
  });
});

describe('Toast', () => {
  function Trigger() {
    const t = useToast();
    return <Button onClick={() => t.show({ tone: 'danger', title: 'Failed' })}>fire</Button>;
  }
  it('announces errors with role=alert and can be dismissed', async () => {
    const user = userEvent.setup();
    render(<ToastProvider><Trigger /></ToastProvider>);
    await user.click(screen.getByText('fire'));
    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
    await user.click(screen.getByLabelText('Dismiss notification'));
    expect(screen.queryByRole('alert')).toBeNull();
  });
  it('is quiet about unused hooks', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Trigger />)).toThrow();
    spy.mockRestore();
  });
});
