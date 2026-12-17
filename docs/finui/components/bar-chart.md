---
title: Bar chart
description: "Compares amounts per category as columns from one baseline, stacked when there are several series."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Bar chart

Compares amounts per category as columns from one baseline, stacked when there are several series.

[See it live](https://finui.finstats.no/#/bar-chart){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/bar-chart.tsx){ .md-button }

```tsx
import { BarChart } from '@/components/ui/bar-chart';

// Its tooltip is the app's: draw <Tooltip /> (components/ui/tooltip) once, for every chart in it.
export function WatchTimeByDay() {
  return (
    <BarChart
      title="Watch time"
      sub="Each day this week"
      categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
      series={[
        { name: 'Films', values: [2, 0, 1.5, 0, 2.5, 4, 3] },
        { name: 'Episodes', values: [1, 2, 1, 3, 1.5, 2, 2.5] },
      ]}
      format={(hours) => `${hours}h`}
    />
  );
}
```

## Import

```tsx
import { BarChart } from '@/components/ui/bar-chart';
```

It comes with the rest of [FinUI](../using.md), and is built with [Chart](chart.md).

## When to use it

Watch time per day, plays per hour, what each library holds. Four series at most; a fifth folds into Other. `format` says each value (hours, plays).

**Not for:** Change over a long run of time ([line-chart](line-chart.md)). Parts of one whole ([donut-chart](donut-chart.md), or a stacked bar). Two measures of different scale on one chart: draw two.

**Comes as:** one series, stacked, many columns (the labels thin out).

## Props

One marked * has to be given.

### `<BarChart>`

Amounts per category, as columns.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` |  | What the chart shows. |
| `sub` | `string` |  | A line under the title. |
| `categories` * | `readonly string[]` |  | The columns' names. |
| `series` * | `readonly Series[]` |  | Four at most; a fifth folds into Other. Several are stacked. |
| `format` | `(value: number) => string` | `compact` | How a value is written. |
| `height` | `number` | `220` | In px. |

</div>

#### `Series`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `values` * | `readonly number[]` | One per category or moment; a missing one is 0. |
| `colour` | `string` | A token of its own (a total that is nobody's, say). Without one it has its place's. |

</div>

## Keyboard and accessibility

A figure named by its title; the plot is one tab stop whose arrows move a tooltip from column to column; every number is in a table read instead of the picture.

**States:** a column pointed at or arrowed to (the others step back).
