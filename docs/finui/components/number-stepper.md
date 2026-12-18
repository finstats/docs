---
title: Number stepper
description: "Takes an exact number, typed or stepped down and up, kept inside its ends."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Number stepper

Takes an exact number, typed or stepped down and up, kept inside its ends.

[See it live](https://finui.finstats.no/#/number-stepper){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/number-stepper.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { NumberStepper } from '@/components/ui/number-stepper';

const BACKUP_GB = 1.5;

export function BackupsKept() {
  const [copies, setCopies] = useState(5);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <NumberStepper label="Backups kept" min={1} max={30} unit="copies" value={copies} onChange={setCopies} />
      <span>About {copies * BACKUP_GB} GB on disk</span>
    </div>
  );
}
```

## Import

```tsx
import { NumberStepper } from '@/components/ui/number-stepper';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

A count or a size where the digits matter: copies kept, minutes, gigabytes. `unit` says what it counts.

**Not for:** A position in a range, where roughly is enough ([slider](slider.md)). A number nobody steps through (a plain field).

**Comes as:** plain, with a unit, in halves (decimal steps), at an end.

## Props

One marked * has to be given.

### `<NumberStepper>`

An exact number, typed, arrowed or stepped down and up, and always kept inside its ends.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | Names the field and its buttons. |
| `value` | `number` |  | The number. |
| `defaultValue` | `number` | `0` | The number to begin with, for a stepper that holds its own state. |
| `onChange` | `(value: number) => void` |  | A number inside the ends. |
| `min` | `number` | `-Infinity` | The least it can be. |
| `max` | `number` | `Infinity` | The most it can be. |
| `step` | `number` | `1` | How far one press goes; 1 unless told. |
| `unit` | `string` |  | Said after the number: "GB". |

</div>

## Keyboard and accessibility

A text input with inputmode numeric or decimal, named by its label (with the unit); arrows step it; the two buttons are named Less and More. A typed value that is not a number is put back.

**States:** a button unavailable at an end, focus-visible.
