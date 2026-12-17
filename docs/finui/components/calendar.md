---
title: Calendar
description: "A month to pick in: one day, several days, or a range from one day to another."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Calendar

A month to pick in: one day, several days, or a range from one day to another.

[See it live](https://finui.finstats.no/#/calendar){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/calendar.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';

const PREMIERES = { '2026-10-09': 'Sintel, season 2', '2026-10-14': 'Tears of Steel' };

export function ReportPeriod() {
  const [period, setPeriod] = useState<{ from: string | null; to: string | null }>({ from: null, to: null });

  return (
    <div>
      <Calendar mode="range" month="2026-10-01" marks={PREMIERES} value={period} onChange={setPeriod} />
      <p>{period.to ? `A report from ${period.from} to ${period.to}` : 'Pick the first day, then the last.'}</p>
    </div>
  );
}
```

## Import

```tsx
import { Calendar } from '@/components/ui/calendar';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Choosing when: a day to look at, the days of a plan, the week a report covers. Marks show what is on a day.

**Not for:** A date somebody types better than they find (a birthday years back: a field). A time of day (time slots).

**Comes as:** one day, several days, a range, within limits, week starting Sunday, two months.

## More examples

### Several days

```tsx
import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';

export function FilmNights() {
  const [nights, setNights] = useState(['2026-10-09', '2026-10-16']);

  return (
    <>
      <Calendar mode="multiple" limit={4} min="2026-10-01" max="2026-10-31" value={nights} onChange={setNights} />
      <p>{nights.length} of 4 film nights this month.</p>
    </>
  );
}
```

## Props

One marked * has to be given.

### `<Calendar>`

A month to pick in, or two of them. The arrows move a day or a week, Home and End to the week's ends, Page Up and Down a month (with Shift a year). Given another value from outside, it turns to the month of the day that is new in it.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `mode` | `M` | `'single'` | One day, several days, or a range from one day to another. |
| `value` | `Picked[M] | null` |  | Days are `'YYYY-MM-DD'`. Single: a day. Multiple: an array of them. Range: `{ from, to }`. |
| `defaultValue` | `Picked[M] | null` | `null` | What is picked to begin with, for a calendar that holds its own state. |
| `onChange` | `(value: Picked[M]) => void` |  | In the same shape. |
| `month` | `string` |  | The month it opens on, as any day in it; by default the month of what is picked, or this one. |
| `marks` | `Record<string, string>` | `{}` | What is on a day: `{ '2026-10-14': 'Tears of Steel' }`. It carries a dot, and says so to a screen reader. |
| `min` | `string | null` |  | The first and the last day that can be picked. |
| `max` | `string | null` |  | The last one. |
| `limit` | `number` |  | The most days that can be picked in multiple. |
| `weekStart` | `0 | 1` | `1` | 1 for Monday, 0 for Sunday. |
| `months` | `1 | 2` | `1` | Two months side by side, the one on the left first. Days of the months around them are left out: they stand beside. |
| `sixWeeks` | `boolean` | `false` | Six weeks whatever the month, so that what is under it stays where it is as the months turn. |
| `locale` | `string` | `appLocale()` | The language of its months and days; by default the app's. |
| `label` | `string` | `'Calendar'` | Names it. |

</div>

#### `Picked`

What is picked in each mode: a day, several of them in order, or a range.

<div class="fs-stack fs-props" markdown>

| Field | Type |
| --- | --- |
| `single` * | `string` |
| `multiple` * | `string[]` |
| `range` * | `DayRange` |

</div>

#### `DayRange`

<div class="fs-stack fs-props" markdown>

| Field | Type |
| --- | --- |
| `from` * | `string | null` |
| `to` * | `string | null` |

</div>

## Keyboard and accessibility

A grid of day buttons, one in the tab order; arrows move a day or a week, Home/End to the week's ends, Page Up/Down a month (with Shift a year), Enter or Space picks. Each day is named in full, with its mark; the month is announced as it changes.

**States:** today, picked, in a range, marked, outside the month, not allowed, focus-visible.
