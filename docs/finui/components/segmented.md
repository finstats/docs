---
title: Segmented
description: "Picks one of a few choices that exclude each other, with all of them in view."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Segmented

Picks one of a few choices that exclude each other, with all of them in view.

[See it live](https://finui.finstats.no/#/segmented){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/segmented.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Segmented } from '@/components/ui/segmented';

const MEASURES = [
  { value: 'time', label: 'Watch time' },
  { value: 'plays', label: 'Plays' },
];
const TOTALS: Record<string, string> = { time: '41 hours this week', plays: '63 plays this week' };

export function WeekInNumbers() {
  const [measure, setMeasure] = useState('time');

  return (
    <div>
      <Segmented label="Measure" options={MEASURES} value={measure} onChange={setMeasure} />
      <p>{TOTALS[measure]}</p>
    </div>
  );
}
```

## Import

```tsx
import { Segmented } from '@/components/ui/segmented';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Two to six short choices: a measure (Watch time · Plays), a range, a sort, a view. size=`'sm'` beside a card title.

**Not for:** Choices that can be on together (chips that toggle). More than six, or long labels (a select or a combobox). Navigation between pages (links).

**Comes as:** default, small.

## Props

One marked * has to be given.

### `<Segmented>`

A few choices side by side (a measure, a range, a sort) of which one is on. The arrows move between them, as in a radio group.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` * | `SegmentedOption<Value>[]` |  | `[{ value, label, title, icon, opens }]`. One with opens is pressed to open something to choose in, instead of being chosen; an arrow only stops at it. |
| `value` | `Value` |  | The value chosen. |
| `defaultValue` | `Value` |  | The one chosen to begin with, for a control that holds its own state. |
| `onChange` | `(value: Value) => void` |  | When another is chosen. |
| `label` * | `string` |  | What the choice is of: the group's name to a screen reader. |
| `size` | `'sm' | 'md'` | `'md'` | Small, to sit beside a card's title. |
| `className` | `string` |  | A class of yours, beside its own. |
| `ref` | `Ref<HTMLDivElement>` |  | The element it draws. |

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

## Keyboard and accessibility

`role="radiogroup"` with `role="radio"` buttons and `aria-checked`; only the checked one is in the tab order; arrow keys move and choose.

**States:** checked, hover, focus-visible.
