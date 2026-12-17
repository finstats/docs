---
title: Donut chart
description: "Shows the parts of one whole as slices of a ring, the whole said in its middle."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Donut chart

Shows the parts of one whole as slices of a ring, the whole said in its middle.

[See it live](https://finui.finstats.no/#/donut-chart){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/donut-chart.tsx){ .md-button }

```tsx
import { DonutChart } from '@/components/ui/donut-chart';

// Its tooltip is the app's: draw <Tooltip /> (components/ui/tooltip) once, for every chart in it.
export function StorageByKind() {
  return (
    <DonutChart
      title="Storage"
      sub="What each kind takes"
      parts={[
        { name: 'Shows', value: 7.6 },
        { name: 'Films', value: 6.1 },
        { name: 'Music', value: 0.3 },
      ]}
      format={(terabytes) => `${terabytes} TB`}
      total={{ value: '14 TB', label: 'of 20 TB' }}
    />
  );
}
```

## Import

```tsx
import { DonutChart } from '@/components/ui/donut-chart';
```

It comes with the rest of [FinUI](../using.md), and is built with [Chart](chart.md).

## When to use it

What a library is made of, how plays split between ways of playing, storage by kind. Four parts at most; the smallest fold into Other. The legend names each with its value and share.

**Not for:** Comparing amounts that are not parts of one whole ([bar-chart](bar-chart.md)). Many parts ([bar-list](bar-list.md)). Changes over time.

**Comes as:** with the whole in the middle, two parts, more than four (Other).

## Props

One marked * has to be given.

### `<DonutChart>`

Parts of one whole, as a ring.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` |  | What the chart shows. |
| `sub` | `string` |  | A line under the title. |
| `parts` * | `readonly DonutPart[]` |  | In any order: the largest comes first, and from the fourth on they fold into Other when there are more than four. |
| `total` | `{ value: ReactNode; label: ReactNode }` |  | The whole, said in the middle. |
| `format` | `(value: number) => string` | `compact` | How a value is written. |
| `size` | `number` | `168` | The ring's width and height, in px. |

</div>

#### `DonutPart`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `value` * | `number` | Its value. |

</div>

## Keyboard and accessibility

A figure named by its title; the ring is one tab stop whose arrows move between slices; its name says every share, and the table repeats the numbers.

**States:** a slice pointed at or arrowed to (the others step back).
