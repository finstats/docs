---
title: Line chart
description: "Shows how a measure changes over time as a line, with a crosshair that says every series at a moment."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Line chart

Shows how a measure changes over time as a line, with a crosshair that says every series at a moment.

[See it live](https://finui.finstats.no/#/line-chart){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/line-chart.tsx){ .md-button }

```tsx
import { LineChart } from '@/components/ui/line-chart';

// Its tooltip is the app's: draw <Tooltip /> (components/ui/tooltip) once, for every chart in it.
export function StreamsThisWeek() {
  return (
    <LineChart
      title="Streams at once"
      sub="The busiest moment of each day"
      labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
      series={[{ name: 'Streams', values: [2, 3, 2, 4, 6, 7, 5] }]}
      limit={{ value: 5, label: 'What the server can take' }}
    />
  );
}
```

## Import

```tsx
import { LineChart } from '@/components/ui/line-chart';
```

It comes with the rest of [FinUI](../using.md), and is built with [Chart](chart.md).

## When to use it

Plays per month, watch time per week, bandwidth over a day. One series gets a wash of its colour under it; several a legend. Four at most.

**Not for:** A few categories to compare ([bar-chart](bar-chart.md)). Two measures of different scale on one chart: draw two, or index both to 100.

**Comes as:** one series with a wash, several series, a year of months, a limit, gone past, with the moments it was hit.

## More examples

### Several series

With two or more there is a legend, and the crosshair says every one of them.

```tsx
import { LineChart } from '@/components/ui/line-chart';

export function PlaysByMonth() {
  return (
    <LineChart
      title="Plays"
      sub="Each month"
      labels={['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']}
      series={[
        { name: 'Films', values: [86, 83, 91, 106, 118, 132] },
        { name: 'Episodes', values: [129, 148, 156, 155, 152, 158] },
      ]}
    />
  );
}
```

## Props

One marked * has to be given.

### `<LineChart>`

A measure over time, as a line.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` |  | What the chart shows. |
| `sub` | `string` |  | A line under the title. |
| `labels` * | `readonly string[]` |  | The moments' names, oldest first. |
| `series` * | `readonly Series[]` |  | Four at most; a fifth folds into Other. |
| `format` | `(value: number) => string` | `compact` | How a value is written. |
| `area` | `boolean` |  | The wash under the lines: on when there is one series, unless said. |
| `height` | `number` | `220` | In px. |
| `limit` | `{ value: number; label?: string }` |  | A line the axis always reaches. What goes past it is drawn in the critical colour. |
| `marks` | `readonly LineMark[]` | `[]` | Moments when something happened, shaded. |

</div>

#### `Series`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `values` * | `readonly number[]` | One per category or moment; a missing one is 0. |
| `colour` | `string` | A token of its own (a total that is nobody's, say). Without one it has its place's. |

</div>

#### `LineMark`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `tone` | `'critical' | 'warning'` |  |
| `values` * | `readonly number[]` | One per moment: it happened where this is above 0. |

</div>

## Keyboard and accessibility

A figure named by its title; the plot is one tab stop whose arrows move the crosshair and its tooltip; every number is in a table read instead of the picture.

**States:** a moment pointed at or arrowed to (the crosshair and its dots).
