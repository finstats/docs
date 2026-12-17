---
title: Date picker
description: "Takes a day, typed in the ways people write one or picked on a calendar that opens under the field."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Date picker

Takes a day, typed in the ways people write one or picked on a calendar that opens under the field.

[See it live](https://finui.finstats.no/#/date-picker){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/date-picker.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { DatePicker } from '@/components/ui/date-picker';

export function FirstBackup() {
  const [day, setDay] = useState<string | null>(null);

  return (
    <div>
      <DatePicker label="First backup" min="2026-10-01" max="2027-12-31" value={day} onChange={setDay} />
      <p>{day ? `The first backup is made on ${day}, at 03:00.` : 'Backups are off until you choose a day.'}</p>
    </div>
  );
}
```

## Import

```tsx
import { DatePicker } from '@/components/ui/date-picker';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Field](field.md) and [Calendar](calendar.md).

## When to use it

A day in a form: when a backup should start, a release date, the first day of a range to keep. `min` and max bound it; the day chosen is said in full under the field.

**Not for:** How far back to look ([date-range](date-range.md)). Several days or a range on the page ([calendar](calendar.md), in its multiple or range mode). A time of day alone.

**Comes as:** empty, a day chosen, with limits, the calendar open.

## Props

One marked * has to be given.

### `<DatePicker>`

A day typed, in the ways people write one, or picked on a calendar that opens under the field. It is said in full below.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | What day it is. |
| `value` | `string | null` |  | Days are `'YYYY-MM-DD'`; null for none. |
| `defaultValue` | `string | null` | `null` | The day to begin with, for a picker that holds its own state. |
| `onChange` | `(day: string | null) => void` |  | Null when the field is emptied. |
| `min` | `string | null` |  | The first and the last day that can be chosen. |
| `max` | `string | null` |  | The last one. |
| `format` | `(day: string) => string` |  | How the field writes the day chosen (`'2026-10-05'`), in place of its own short form: "5 Oct 2026". |
| `parse` | `(text: string) => string | null` |  | Asked first what a typed day is; null leaves it to the picker, which reads the ways people usually write one. It, or the picker, must be able to read what `format` writes. |
| `defaultOpen` | `boolean` | `false` | Starts with the calendar shown. |
| `id` | `string` | `idAfter(label)` | Made from the label when left out; two pickers of one label on a page take an id each. |

</div>

## Keyboard and accessibility

A labelled text input; the button that opens the calendar says what it does and whether it is open (`aria-expanded`); the calendar is a dialog Esc closes; the day chosen is announced in full.

**States:** open, a day typed that is not one (an error in words).
