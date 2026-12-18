---
title: Heatmap
description: "Shows how busy each moment was as a grid of cells, from quiet to busy in steps of one colour."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Heatmap

Shows how busy each moment was as a grid of cells, from quiet to busy in steps of one colour.

[See it live](https://finui.finstats.no/#/heatmap){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/heatmap.tsx){ .md-button }

```tsx
import { Heatmap } from '@/components/ui/heatmap';

const PLAYS = [
  [0, 1, 2, 6],
  [0, 0, 3, 5],
  [1, 2, 5, 9],
  [2, 4, 6, 8],
];

// Its tooltip is the app's: draw <Tooltip /> (components/ui/tooltip) once, for every chart in it.
export function WhenPeopleWatch() {
  return (
    <Heatmap
      title="When people watch"
      sub="Plays from each hour on"
      rows={['Thu', 'Fri', 'Sat', 'Sun']}
      cols={['00', '06', '12', '18']}
      values={PLAYS}
      format={(plays) => `${plays} plays`}
    />
  );
}
```

## Import

```tsx
import { Heatmap } from '@/components/ui/heatmap';
```

It comes with the rest of [FinUI](../using.md), and is built with [Chart](chart.md).

## When to use it

When people watch: the hours of each weekday; a year of days. Each step is one of the `--heat` tokens, so a preset reaches them; the key says less and more.

**Not for:** Exact amounts to compare ([bar-chart](bar-chart.md)). A diverging measure, above and below a middle (that needs two hues).

**Comes as:** hours of the week, with every column named, sparse.

## Props

One marked * has to be given.

### `<Heatmap>`

How busy each moment was, as a grid.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` |  | What the chart shows. |
| `sub` | `string` |  | A line under the title. |
| `rows` * | `readonly string[]` |  | Their names. |
| `cols` * | `readonly string[]` |  | Their names. |
| `values` * | `readonly (readonly number[])[]` |  | One list a row, one value a column. |
| `format` | `(value: number) => string` | `compact` | How a value is written. |
| `every` | `number` |  | Name every nth column; without it, as many as there is room for. |

</div>

## Keyboard and accessibility

A figure named by its title; the grid is one tab stop whose arrows move a tooltip from cell to cell; the table holds every value.

**States:** a cell pointed at or arrowed to (ringed).
