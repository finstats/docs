---
title: What moves
description: The FinUI components FinMotion moves by itself, each with an example.
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# What moves

Once [`<Motion>`](react/motion.md) is in the app, these FinUI components move by themselves. Nothing in the code of a page changes for it: every example here is FinUI’s component as it is always written. What waits to be asked for is on [its own page](classes.md).

## Controls

### Toggle: a switch with weight

Pressed, FinUI’s knob is thrown across and stretches on the way, landing at rest at the other end.

**When:** at once, when a person does something to it, on [snap](springs.md). [See it move](https://finmotion.finstats.no/#/part/toggle); the component is FinUI’s [Toggle](../finui/components/toggle.md).

```tsx
import { useState } from 'react';
import { SettingRow } from '@/components/ui/setting-row';
import { Toggle } from '@/components/ui/toggle';

const SETTINGS = [
  { id: 'profiles', label: 'Public profiles' },
  { id: 'short-plays', label: 'Count short plays' },
  { id: 'new-titles', label: 'Tell me about new titles' },
];

export function ServerSettings() {
  const [on, setOn] = useState<Record<string, boolean>>({ profiles: true });

  return (
    <div className="fui-setting-row__rows" style={{ width: '100%' }}>
      {SETTINGS.map(({ id, label }) => (
        <SettingRow key={id} id={id} label={label}>
          <Toggle checked={!!on[id]} onChange={(next) => setOn({ ...on, [id]: next })} aria-labelledby={`${id}-label`} />
        </SettingRow>
      ))}
    </div>
  );
}
```

### Tabs: an underline that inches

One line under the row instead of an edge under each tab, moving like an inchworm: the edge it goes towards leads, the other follows.

**When:** at once, when a person does something to it, on [snap](springs.md) and [settle](springs.md). [See it move](https://finmotion.finstats.no/#/part/tabs); the component is FinUI’s [Tabs](../finui/components/tabs.md).

```tsx
import { Tabs } from '@/components/ui/tabs';

export function FilmTabs() {
  return (
    <Tabs
      label="Big Buck Bunny"
      tabs={[
        { key: 'overview', label: 'Overview', panel: 'A giant rabbit, three bullies and a quiet afternoon in the meadow.' },
        { key: 'plays', label: 'Plays', count: 128, panel: 'Played 128 times by five people, most of them on a Sunday evening.' },
        { key: 'files', label: 'Files', count: 2, panel: '1080p HEVC, 4.1 GB; and 4K, 11 GB.' },
        { key: 'people', label: 'Everyone who watched it', panel: 'alice, bob, carol, dave and erin.' },
      ]}
    />
  );
}
```

### Field: a gentle no

When FinUI gives a field a new error, the input shakes its head the way a person does, and the error arrives under it a moment later.

**When:** at once, when a person does something to it, on [settle](springs.md). [See it move](https://finmotion.finstats.no/#/part/field); the component is FinUI’s [Field](../finui/components/field.md).

```tsx
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/field';

export function InviteForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');

  function send(event: FormEvent) {
    event.preventDefault();
    const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    setError(valid ? '' : 'That is not an address: it needs an @ and a domain.');
    setSentTo(valid ? email : '');
  }

  return (
    <form onSubmit={send} noValidate style={{ display: 'grid', gap: 14, justifyItems: 'start' }}>
      <FormField
        id="invite-email"
        label="E-mail"
        type="email"
        placeholder="you@example.org"
        help="Where the invitation goes."
        error={error}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <Button type="submit" variant="primary">Send the invitation</Button>
      <p aria-live="polite">{sentTo && `On its way to ${sentTo}.`}</p>
    </form>
  );
}
```

### Copy: a tick in one stroke

When FinUI’s copy button has copied, its tick is drawn in one stroke rather than swapped in, and a ring spreads from where it was pressed.

**When:** at once, when a person does something to it, on [settle](springs.md) and [glide](springs.md). [See it move](https://finmotion.finstats.no/#/part/copy); the component is FinUI’s [Copy](../finui/components/copy.md).

```tsx
import { CodeLine } from '@/components/ui/code-block';
import { CopyButton } from '@/components/ui/copy';

const SERVER = 'http://192.168.1.10:8096';

export function ConnectInstructions() {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <CodeLine text={`curl -fsS ${SERVER}/health`} label="Copy the command" />
      <span className="fui-copy__row">
        <code className="mono">{SERVER}</code>
        <CopyButton text={SERVER} label="Copy the address" />
      </span>
    </div>
  );
}
```

## Numbers and charts

### Stat tile: numbers roll

A tile whose figure changes rolls it like a film counter, so you see by how much it moved and not only to what. One marked `fm-roll` rolls up from zero the first time it is seen.

**When:** where the page marks it, on [drift](springs.md) and [snap](springs.md). [See it move](https://finmotion.finstats.no/#/part/stat-tile); the component is FinUI’s [Stat tile](../finui/components/stat-tile.md).

Its example, with `fm-roll` on it too, is under [Classes you add](classes.md#stat-tile-numbers-roll).

### Bar chart: columns rise

The first time a bar chart is seen, its columns rise from the axis one after another and overshoot a hair before resting.

**When:** the first time it is seen, on [drift](springs.md). [See it move](https://finmotion.finstats.no/#/part/bar-chart); the component is FinUI’s [Bar chart](../finui/components/bar-chart.md).

```tsx
import { BarChart } from '@/components/ui/bar-chart';

export function PlaysByWeekday() {
  return (
    <BarChart
      title="Plays by weekday"
      sub="An invented week"
      categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
      series={[
        { name: 'Films', values: [12, 9, 14, 11, 22, 31, 27] },
        { name: 'Episodes', values: [18, 21, 17, 24, 19, 26, 30] },
      ]}
    />
  );
}
```

### Line chart: a line drawn as a pen would

The first time a line chart is seen, each line is drawn left to right, the wash under it follows, and the last value lands as its dot.

**When:** the first time it is seen, on [glide](springs.md) and [drift](springs.md). [See it move](https://finmotion.finstats.no/#/part/line-chart); the component is FinUI’s [Line chart](../finui/components/line-chart.md).

```tsx
import { LineChart } from '@/components/ui/line-chart';

export function PlaysByMonth() {
  return (
    <LineChart
      title="Plays"
      sub="Each month of the last year"
      labels={['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']}
      series={[
        { name: 'Films', values: [74, 91, 102, 105, 102, 94, 86, 83, 91, 106, 118, 132] },
        { name: 'Episodes', values: [120, 119, 110, 99, 97, 109, 129, 148, 156, 155, 152, 158] },
      ]}
    />
  );
}
```

### Sparkline: a small line, drawn in

The first time a sparkline is seen it is drawn in, and the last value lands as its dot.

**When:** the first time it is seen, on [settle](springs.md) and [drift](springs.md). [See it move](https://finmotion.finstats.no/#/part/sparkline); the component is FinUI’s [Sparkline](../finui/components/sparkline.md).

```tsx
import { Sparkline } from '@/components/ui/sparkline';
import { StatTile, StatTiles } from '@/components/ui/stat-tile';

const MEASURES = [
  { label: 'Watched this week', weeks: [12, 15, 14, 19, 22, 27, 34] },
  { label: 'Hours this week', weeks: [30, 26, 27, 22, 25, 19, 21] },
  { label: 'New titles', weeks: [2, 3, 3, 5, 4, 7, 9] },
];

export function SevenWeeks() {
  return (
    <StatTiles three>
      {MEASURES.map(({ label, weeks }) => (
        <StatTile
          key={label}
          label={label}
          value={String(weeks.at(-1))}
          hint="Each week for seven weeks"
          spark={<Sparkline values={weeks} label={`${label}, each week: ${weeks.join(', ')}`} />}
        />
      ))}
    </StatTiles>
  );
}
```

### Donut chart: a donut, poured

The first time a donut is seen it is poured round from the top, one share after another, the largest first and longest.

**When:** the first time it is seen, on [glide](springs.md). [See it move](https://finmotion.finstats.no/#/part/donut-chart); the component is FinUI’s [Donut chart](../finui/components/donut-chart.md).

```tsx
import { DonutChart } from '@/components/ui/donut-chart';

export function HowItPlays() {
  return (
    <DonutChart
      title="How it plays"
      sub="An invented month"
      total={{ value: '1,284', label: 'plays' }}
      parts={[
        { name: 'Direct play', value: 796 },
        { name: 'Direct stream', value: 295 },
        { name: 'Transcode', value: 193 },
      ]}
    />
  );
}
```

### Heatmap: a ripple

A cell pressed answers like water: the cells around it light and settle in rings, the nearest first.

**When:** at once, when a person does something to it, on [settle](springs.md). [See it move](https://finmotion.finstats.no/#/part/heatmap); the component is FinUI’s [Heatmap](../finui/components/heatmap.md).

```tsx
import { Heatmap } from '@/components/ui/heatmap';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = Array.from({ length: 24 }, (_, hour) => String(hour).padStart(2, '0'));

/** An invented week: quiet mornings, busy evenings. */
function plays(day: number, hour: number) {
  const usual = hour >= 18 ? 6 : hour >= 12 ? 2 : 0;
  return usual + ((day * 5 + hour * 3) % 4);
}

export function WhenPeopleWatch() {
  return (
    <Heatmap
      title="When people watch"
      sub="Plays by hour and weekday"
      rows={DAYS}
      cols={HOURS}
      values={DAYS.map((_, day) => HOURS.map((_, hour) => plays(day, hour)))}
    />
  );
}
```

## Overlays

### Toast: notices held like cards

FinUI’s notices are held like a hand of cards: piled, the newest in front and the older ones peeking out behind it; pointed at, the hand fans open so each can be read. One dismissed drops away while the pile closes up.

**When:** at once, when a person does something to it, on [settle](springs.md) and [snap](springs.md). [See it move](https://finmotion.finstats.no/#/part/toast); the component is FinUI’s [Toast](../finui/components/toast.md).

```tsx
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { toast, Toaster, type ToastOptions } from '@/components/ui/toast';

const NEWS: ToastOptions[] = [
  { text: 'The library was read again: 12 new titles.', tone: 'good' },
  { text: 'Sintel was added to Films.' },
  { text: 'The server took long to answer.', tone: 'warning' },
  { text: 'alice started watching Spring.' },
  { text: 'The backup could not be written.', tone: 'critical' },
];

export function LibraryNews() {
  const sent = useRef(0);

  return (
    <>
      <Button variant="primary" onClick={() => toast(NEWS[sent.current++ % NEWS.length]!)}>Send a notice</Button>
      {/* Once in an app, wherever it is. */}
      <Toaster />
    </>
  );
}
```

### Drawer: a sheet that gives

A drawer slides in on glide. A bottom sheet is held by its head: down it follows the finger and, let go past half its height or flicked, it goes; up it gives like a band.

**When:** at once, when a person does something to it, on [glide](springs.md) and [drift](springs.md). [See it move](https://finmotion.finstats.no/#/part/drawer); the component is FinUI’s [Drawer](../finui/components/drawer.md).

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Drawer, type DrawerSide } from '@/components/ui/drawer';
import { Fact, Facts } from '@/components/ui/facts';

export function FilmDetails() {
  const [side, setSide] = useState<DrawerSide>('bottom');
  const [isOpen, setOpen] = useState(false);

  function openFrom(next: DrawerSide) {
    setSide(next);
    setOpen(true);
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <Button variant="primary" onClick={() => openFrom('bottom')}>A sheet from the bottom</Button>
      <Button onClick={() => openFrom('right')}>A drawer from the right</Button>
      <Drawer title="Big Buck Bunny" side={side} open={isOpen} onClose={() => setOpen(false)}>
        <Facts>
          <Fact label="Resolution">1080p HEVC</Fact>
          <Fact label="Size" mono>4.1 GB</Fact>
          <Fact label="Audio">English · Japanese</Fact>
          <Fact label="Played">128 times</Fact>
        </Facts>
      </Drawer>
    </div>
  );
}
```

### Modal: a dialog arrives

A dialog rises a little and comes up to size as the page behind it dims. Styles only: there is nothing to listen to.

**When:** at once, when a person does something to it, on [settle](springs.md). [See it move](https://finmotion.finstats.no/#/part/modal); the component is FinUI’s [Modal](../finui/components/modal.md).

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';

export function RemoveFilm() {
  const [isAsking, setAsking] = useState(false);
  const close = () => setAsking(false);

  return (
    <>
      <Button onClick={() => setAsking(true)}>Remove Sintel</Button>
      <Modal title="Remove Sintel from the library?" open={isAsking} onClose={close}>
        <p>Its plays stay in the history; the file stays on the disk.</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <Button variant="danger" onClick={close}>Remove it</Button>
          <Button variant="ghost" onClick={close}>Keep it</Button>
        </div>
      </Modal>
    </>
  );
}
```

## Pages

### Data table: rows that make room

When a FinUI table is sorted, its rows move from where they were to where the sort put them. A table marked `fm-arrive` deals its rows in, one after another, the first time it is seen.

**When:** where the page marks it, on [settle](springs.md) and [drift](springs.md). [See it move](https://finmotion.finstats.no/#/part/data-table); the component is FinUI’s [Data table](../finui/components/data-table.md).

Its example, with `fm-arrive` on it too, is under [Classes you add](classes.md#data-table-rows-that-make-room).
