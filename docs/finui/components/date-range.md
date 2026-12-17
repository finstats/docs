---
title: Date range
description: "How far back to look: a few ranges with a name, and \"Custom\", which opens a panel to choose the first and the last day in."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Date range

How far back to look: a few ranges with a name, and "Custom", which opens a panel to choose the first and the last day in.

[See it live](https://finui.finstats.no/#/date-range){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/date-range.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { RangePicker, type DateSpan } from '@/components/ui/date-range';

const PRESETS = [
  { value: 7, label: '7d', title: 'The last 7 days' },
  { value: 30, label: '30d', title: 'The last 30 days' },
  { value: 365, label: '1y', title: 'The last year' },
  { value: 0, label: 'All', title: 'All time' },
];

export function WatchTimeRange() {
  const [range, setRange] = useState<number | DateSpan>(30);
  const [recent, setRecent] = useState<DateSpan[]>([]);

  function choose(next: number | DateSpan) {
    setRange(next);
    if (typeof next === 'object') setRecent([next, ...recent.filter((span) => span.from !== next.from || span.to !== next.to)]);
  }

  return (
    <RangePicker
      label="Time range"
      presets={PRESETS}
      customBefore={0}
      min="2024-03-01"
      recent={recent}
      value={range}
      onChange={choose}
    />
  );
}
```

## Import

```tsx
import { RangePicker, RangePanel } from '@/components/ui/date-range';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Button](button.md), [Field](field.md), [Segmented](segmented.md), [Calendar](calendar.md), [Sheet](sheet.md), [Slider](slider.md), [Date picker](date-picker.md) and [Popover](popover.md).

## When to use it

Over figures and charts that cover a stretch of time. Presets answer most questions in one press; Custom is for the rest: last October, the week somebody visited. Give it min, the first day there is, and the panel has a slider across all of them.

**Not for:** One day ([date-picker](date-picker.md)). Ranges alone, where no custom one makes sense ([segmented](segmented.md)). A time of day.

**Comes as:** a preset chosen, a range chosen, with the whole history as a slider, with ranges used lately.

## More examples

### Days written another way

`format` writes the two fields and the ends of the slider. `parse` is asked first what somebody typed; what it answers null to is read in the usual ways, so *5 Oct 2026* still works here.

```tsx
import { useState } from 'react';
import { RangePicker, type DateSpan } from '@/components/ui/date-range';

const PRESETS = [{ value: 7, label: 'Week' }, { value: 30, label: 'Month' }];

const slashed = (day: string) => day.replaceAll('-', '/');
const unslashed = (text: string) => (/^\d{4}\/\d{2}\/\d{2}$/.test(text) ? text.replaceAll('/', '-') : null);

export function ReportRange() {
  const [range, setRange] = useState<number | DateSpan>({ from: '2026-10-01', to: '2026-10-31' });

  return (
    <RangePicker label="Report" presets={PRESETS} value={range} onChange={setRange} format={slashed} parse={unslashed} />
  );
}
```

## Props

One marked * has to be given.

### `<RangePicker>`

How far back to look: a few ranges with a name, and "Custom", which opens a panel to choose the first and the last day in: typed, pressed on a calendar or dragged along the whole history. Nothing changes until it is applied.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | What the range is of: the group's name to a screen reader. |
| `presets` * | `SegmentedOption<Preset>[]` |  | The ranges that have a name: 7d, 30d, All. One whose value is a number of days is where the panel starts from. |
| `value` * | `Preset | DateSpan` |  | A preset's value, or the days chosen. |
| `onChange` * | `(value: Preset | DateSpan) => void` |  | Another preset was pressed, or a range applied. |
| `customBefore` | `Preset` |  | The preset "Custom" stands before; at the end when left out. |
| `onOpen` | `() => void` |  | The panel opened: the time to fetch what `min` and `recent` need. |
| `min` | `string` |  | The first day there is: with it, the panel has a slider across all of them. |
| `max` | `string` | `today()` | The last one; today when left out. |
| `recent` | `DateSpan[]` |  | Ranges used lately, the newest first, offered to press. The first four that still have days are shown. |
| `format` | `(day: string) => string` |  | How a field writes a day (`'2026-10-05'`), in place of its own short form: "5 Oct 2026". |
| `parse` | `(text: string) => string | null` |  | Asked first what a typed day is; null leaves it to the picker. One of them must read what `format` writes. |

</div>

#### `SegmentedOption<Value>`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `value` * | `Value` | Its value. |
| `label` * | `string` | Its words. |
| `title` | `string` | Its heading. |
| `icon` | `ReactNode` | Before its words: an icon. |
| `opens` | `SegmentedOpening` | One that opens something to choose in, instead of being chosen as it stands. |

</div>

#### `SegmentedOpening`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `onOpen` * | `(button: HTMLButtonElement) => void` | It was pressed, with the pointer, Enter or Space, chosen or not. An arrow only stops at it. |
| `open` * | `boolean` | What it opens is open. |
| `id` | `string` | The id of what it opens. |

</div>

#### `DateSpan`

From one day to another, both included; days are `'YYYY-MM-DD'`.

<div class="fs-stack fs-props" markdown>

| Field | Type |
| --- | --- |
| `from` * | `string` |
| `to` * | `string` |

</div>

### `<RangePanel>`

The panel alone, for a page that holds it open: three ways to the same draft, and nothing done with it until Apply.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` * | `string | number | DateSpan` |  | The days it starts from: a range, or a preset's value, which is a number of days where it can be. |
| `onApply` * | `(span: DateSpan) => void` |  | Apply was pressed, with a first and a last day to apply. |
| `onCancel` * | `() => void` |  | Cancel was pressed: the draft is its own and goes with it. |
| `months` | `1 | 2` |  | How many months stand side by side; as many as the window has room for when left out. |
| `min` | `string` |  | The first day there is: with it, the panel has a slider across all of them. |
| `max` | `string` | `today()` | The last one; today when left out. |
| `recent` | `DateSpan[]` | `[]` | Ranges used lately, the newest first, offered to press. The first four that still have days are shown. |
| `format` | `(day: string) => string` |  | How a field writes a day (`'2026-10-05'`), in place of its own short form: "5 Oct 2026". |
| `parse` | `(text: string) => string | null` |  | Asked first what a typed day is; null leaves it to the picker. One of them must read what `format` writes. |

</div>

## Keyboard and accessibility

A radio group whose arrows move between the presets and choose; they only stop at Custom, and Enter or Space opens its panel (`aria-haspopup`, `aria-expanded`). The panel is a dialog that keeps Tab inside: two labelled fields, a grid of days moved along by the arrows, two slider thumbs. Enter in a field applies, Esc leaves everything as it was, and the focus goes back to Custom.

**States:** open, a first day chosen and no last one yet, a day typed that is not one (an error in words), a sheet on a phone.
