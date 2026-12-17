---
title: Meter
description: "Shows how far along something is, or how full, as a bar."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Meter

Shows how far along something is, or how full, as a bar.

[See it live](https://finui.finstats.no/#/meter){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/meter.tsx){ .md-button }

```tsx
import { Card } from '@/components/ui/card';
import { Meter } from '@/components/ui/meter';

export function DiskSpace() {
  const used = 5.2;
  const size = 8;

  return (
    <Card title="Films" sub={`${used} of ${size} TB used`}>
      <Meter block value={used / size} label="Space used by films" />
    </Card>
  );
}
```

## Import

```tsx
import { Meter } from '@/components/ui/meter';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Beside a number it illustrates (how much of a play was watched), wide under a running job, block for a disk. Indeterminate while a job has not said how far it is.

**Not for:** The only statement of a value: the number is written beside it. A bar for several quantities at once (a chart).

**Comes as:** inline, wide, block, indeterminate.

## Props

### `<Meter>`

How far along something is, or how full, as a thin bar.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `number` | `0` | How far along, from 0 to 1. |
| `wide` | `boolean` |  | Under a running job. |
| `block` | `boolean` |  | The whole width: a disk. |
| `indeterminate` | `boolean` |  | Nobody knows yet how far it is. |
| `label` | `string` |  | Its name for a screen reader. Without one the bar is decoration beside the number it illustrates. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

`role="progressbar"` with `aria-valuenow` when it is given a label; without one it is decoration beside a number.

**States:** indeterminate holds still with reduced motion.
