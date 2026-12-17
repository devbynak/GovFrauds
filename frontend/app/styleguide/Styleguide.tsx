'use client';
import { useState, type ReactNode } from 'react';
import {
  Badge, BarChart, Button, Card, CardBody, CardFooter, CardTitle, ChartFrame, Combobox, Dialog,
  EmptyState, Input, Logo, Progress, SampleDataLabel, Select, SeverityBadge, Skeleton, SkeletonText,
  Sparkline, Stepper, Table, TBody, Td, Textarea, Th, THead, Tooltip, Tr, Tabs, Icon, useToast,
  type ChartSeries,
} from '@/components/ui';
import { BRANDS } from '@/lib/brand';
import { colorTokens, severityScale, spacingTokens, type Severity } from '@/lib/theme';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-border py-10">
      <h2 id={id} className="mb-6 text-2xl font-semibold text-ink">{title}</h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}

function Swatch({ name }: { name: string }) {
  return (
    <li className="flex items-center gap-3">
      <span aria-hidden className="h-10 w-10 shrink-0 rounded-md border border-border-strong" style={{ backgroundColor: `var(--${name})` }} />
      <code className="font-mono text-sm">{name}</code>
    </li>
  );
}

const states = [
  'Andhra Pradesh', 'Bihar', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
].map((s) => ({ value: s.toLowerCase().replace(/\s+/g, '-'), label: s }));

const series: ChartSeries[] = [
  { name: 'Received', color: 1, pattern: 'solid' },
  { name: 'Published', color: 2, pattern: 'diagonal' },
];
const chartData = [
  { label: 'Police', values: [42, 18] },
  { label: 'Municipal', values: [35, 21] },
  { label: 'Revenue', values: [27, 9] },
  { label: 'Transport', values: [19, 12] },
];

const specimens: { lang: string; name: string; text: string }[] = [
  { lang: 'en', name: 'English', text: 'Report corruption. Stay anonymous.' },
  { lang: 'hi', name: 'Hindi', text: 'भ्रष्टाचार की शिकायत करें। गुमनाम रहें।' },
  { lang: 'ml', name: 'Malayalam', text: 'അഴിമതി റിപ്പോർട്ട് ചെയ്യുക. അജ്ഞാതനായി തുടരുക.' },
  { lang: 'ta', name: 'Tamil', text: 'ஊழலைப் புகாரளியுங்கள். அடையாளம் மறைத்து இருங்கள்.' },
  { lang: 'bn', name: 'Bengali', text: 'দুর্নীতির খবর দিন। অজ্ঞাত থাকুন।' },
  { lang: 'te', name: 'Telugu', text: 'అవినీతిని నివేదించండి. అజ్ఞాతంగా ఉండండి.' },
  { lang: 'mr', name: 'Marathi', text: 'भ्रष्टाचाराची तक्रार करा. निनावी राहा.' },
];

export function Styleguide() {
  const toast = useToast();
  const [dialog, setDialog] = useState(false);
  const [state, setState] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [text, setText] = useState('');

  return (
    <div>
      <h1 className="font-serif text-4xl font-semibold">Design system</h1>
      <p className="mt-3 max-w-prose text-muted">
        Internal reference. Not indexed. Every component here is built on the tokens in <code className="font-mono text-sm">app/tokens.css</code>.
        Use the theme button in the header to check dark mode.
      </p>

      <Section id="brand" title="Name and logo (one config value)">
        <p className="max-w-prose text-muted">
          Change <code className="font-mono text-sm">ACTIVE_BRAND</code> in <code className="font-mono text-sm">lib/brand.ts</code> to swap the name and mark across the site.
          Shortlist names are unchecked for domain and trademark availability.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(BRANDS).map(([key, b]) => (
            <li key={key} className="rounded-lg border border-border bg-surface p-4">
              <p className="mb-2 font-mono text-xs text-muted">{key}</p>
              <span className="inline-flex items-center gap-2 text-accent">
                <Logo of={b} />
              </span>
              <p className="mt-2 text-sm text-muted">mark: {b.mark}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="color" title="Colour">
        {Object.entries(colorTokens).map(([group, names]) => (
          <div key={group}>
            <h3 className="mb-3 text-lg font-semibold capitalize">{group}</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{names.map((n) => <Swatch key={n} name={n} />)}</ul>
          </div>
        ))}
        <div>
          <h3 className="mb-3 text-lg font-semibold">Severity (colour, shape and word together)</h3>
          <div className="flex flex-wrap gap-3">
            {([1, 2, 3, 4] as Severity[]).map((l) => <SeverityBadge key={l} level={l} />)}
          </div>
          <p className="mt-3 max-w-prose text-sm text-muted">
            Lightness changes in a fixed order, so the ramp reads in greyscale. Shapes: {Object.values(severityScale).map((s) => `${s.label} is a ${s.shape}`).join(', ')}.
          </p>
        </div>
      </Section>

      <Section id="type" title="Typography">
        <div>
          <p className="font-serif text-5xl font-semibold leading-tight">Serif for big headlines only</p>
          <p className="mt-2 text-xl">Humane sans for all interface text. Base size is 17px.</p>
          <p className="mt-2 text-sm text-muted">Reference numbers use mono: <span className="whitespace-nowrap font-mono text-base text-ink">REF-7K4Q-92XD</span></p>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {specimens.map((s) => (
            <li key={s.lang} className="rounded-lg border border-border bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{s.name}</p>
              <p lang={s.lang} className="mt-1 text-xl font-semibold">{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">Specimen text in languages other than English is pending translator review.</p>
        <p className="text-sm text-muted">Spacing scale (4px base): {spacingTokens.join(', ')}.</p>
      </Section>

      <Section id="buttons" title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Report anonymously</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Remove</Button>
          <Button loading>Sending</Button>
          <Button disabled>Disabled</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section id="forms" title="Form controls">
        <div className="grid gap-6 md:grid-cols-2">
          <Input label="Office name" hint="The office, not a person." placeholder="e.g. Taluk office" />
          <Input label="Reference" required error="Enter the reference number." defaultValue="" />
          <Select label="Category" placeholder="Choose one" options={[{ value: 'bribe', label: 'Bribe demanded' }, { value: 'fund', label: 'Funds misused' }, { value: 'fake', label: 'Fake documents' }]} />
          <Combobox label="State or union territory" options={states} value={state} onChange={setState} placeholder="Start typing" hint="Type to filter, arrow keys to move, Enter to choose." />
          <div className="md:col-span-2">
            <Textarea label="What happened" hint="Describe the event. Leave out names, phone numbers and ID numbers." value={text} onChange={(e) => setText(e.target.value)} showCount maxLength={600} />
          </div>
        </div>
      </Section>

      <Section id="cards" title="Card, badge, tooltip">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <div className="mb-2 flex flex-wrap gap-2">
              <SampleDataLabel />
              <Badge tone="warning">Allegation, not verified</Badge>
              <SeverityBadge level={3} />
            </div>
            <CardTitle>Bribe asked for a land record copy</CardTitle>
            <CardBody>Sample card. Reports are allegations until a review confirms them.</CardBody>
            <CardFooter>
              <Tooltip text="Opens the full report"><Button variant="secondary">Read report</Button></Tooltip>
            </CardFooter>
          </Card>
          <div className="flex flex-wrap content-start gap-2">
            {(['neutral', 'accent', 'success', 'warning', 'danger', 'info'] as const).map((t) => <Badge key={t} tone={t}>{t}</Badge>)}
          </div>
        </div>
      </Section>

      <Section id="nav" title="Tabs, stepper, progress">
        <Tabs label="Example tabs" items={[
          { id: 'a', label: 'Overview', content: <p>Tabs use arrow keys, Home and End.</p> },
          { id: 'b', label: 'Evidence', content: <p>Second panel.</p> },
          { id: 'c', label: 'History', content: <p>Third panel.</p> },
        ]} />
        <Stepper steps={[{ id: 'where', label: 'Where' }, { id: 'what', label: 'What happened' }, { id: 'details', label: 'Details and evidence' }, { id: 'review', label: 'Review and send' }]} current={step} />
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button>
          <Button onClick={() => setStep((s) => Math.min(3, s + 1))}>Next</Button>
        </div>
        <Progress label="Upload" value={64} />
        <Progress label="Checking file" />
      </Section>

      <Section id="table" title="Table">
        <Table caption="Sample queue (sample data)">
          <THead><Tr><Th>Item</Th><Th>Severity</Th><Th>Age</Th></Tr></THead>
          <TBody>
            <Tr><Th scope="row" className="font-medium">Sample item A</Th><Td><SeverityBadge level={4} /></Td><Td>3 days</Td></Tr>
            <Tr><Th scope="row" className="font-medium">Sample item B</Th><Td><SeverityBadge level={2} /></Td><Td>1 day</Td></Tr>
          </TBody>
        </Table>
      </Section>

      <Section id="feedback" title="Dialog, toast, empty state, skeleton">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setDialog(true)}>Open dialog</Button>
          <Button variant="secondary" onClick={() => toast.show({ tone: 'success', title: 'Saved', body: 'Nothing was stored in your browser.' })}>Show toast</Button>
          <Button variant="secondary" onClick={() => toast.show({ tone: 'danger', title: 'Could not send', body: 'Check your connection and try again.' })}>Show error toast</Button>
        </div>
        <Dialog open={dialog} onClose={() => setDialog(false)} title="Leave quickly?" description="This clears the form and opens a neutral site." actions={<><Button variant="secondary" onClick={() => setDialog(false)}>Stay</Button><Button onClick={() => setDialog(false)}>Leave now</Button></>} />
        <EmptyState icon="search" title="No reports match these filters" description="Try removing a filter. Sample data is hidden once real reports exist." action={<Button variant="secondary">Clear filters</Button>} />
        <div aria-busy="true" className="grid gap-4 md:grid-cols-2">
          <Card><Skeleton className="mb-3 h-6 w-1/2" /><SkeletonText /></Card>
          <Card><Skeleton className="mb-3 h-6 w-2/3" /><SkeletonText lines={4} /></Card>
        </div>
        <p className="inline-flex items-center gap-2 text-sm text-muted"><Icon name="info" size={18} /> Skeletons pulse only when motion is allowed.</p>
      </Section>

      <Section id="charts" title="Charts">
        <ChartFrame
          title="Reports by office type"
          summary="Police offices have the most received reports in this sample."
          sample
          source="Source: sample data for design review."
          csv={{ headers: ['Office type', 'Received', 'Published'], rows: chartData.map((d) => [d.label, ...d.values]), filename: 'sample-reports-by-office.csv' }}
        >
          <BarChart label="Reports by office type" data={chartData} series={series} />
        </ChartFrame>
        <ChartFrame title="Weekly submissions" summary="Submissions rose then levelled off (sample)." sample>
          <Sparkline label="Weekly submissions" points={[12, 15, 14, 22, 31, 29, 33]} />
        </ChartFrame>
      </Section>
    </div>
  );
}
