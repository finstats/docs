---
title: Stat figure
description: "Writes a figure the way a classic stats page does: a label over large numbers, each with its small unit."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Stat figure

Writes a figure the way a classic stats page does: a label over large numbers, each with its small unit.

[See it live](https://finui.finstats.no/#/stat-figure){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/stat-figure.tsx){ .md-button }

```tsx
import { durationMeasure, StatFigure, StatFigures } from '@/components/ui/stat-figure';

export function WatchedSoFar() {
  return (
    <StatFigures>
      <StatFigure label="Today" measures={[[['3', 'plays']], durationMeasure(5_400)]} />
      <StatFigure label="Last 7 days" measures={[[['21', 'plays']], durationMeasure(33_240)]} />
    </StatFigures>
  );
}
```

## Import

```tsx
import { StatFigure, StatFigures, durationMeasure } from '@/components/ui/stat-figure';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

How much was watched over a span: today, the last week, all time; a row of them.

**Not for:** A figure with a trend or a chart beside it ([stat-tile](stat-tile.md)). A list of many figures ([facts](facts.md)).

**Comes as:** one measure, two measures divided by a slash, in a row.

## Props

One marked * has to be given.

### `<StatFigure>`

A figure as a classic stats page writes it: a label over large numbers, each with its small unit.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `label` * | `ReactNode` | What it counts. |
| `measures` * | `Measure[]` | Two measures of one thing are divided by a slash: "21 plays / 9 hrs 14 mins". |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

```ts
type Measure = Amount[];
type Amount = [number: ReactNode, unit?: ReactNode];
```

### `<StatFigures>`

A row of figures, as many to a row as the width allows.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `durationMeasure()`

A duration in seconds as a measure: days, hrs and mins, the larger ones only when they are there.

```ts
durationMeasure(seconds: number): [number: string, unit: 'days' | 'hrs' | 'mins'][]
```

## Keyboard and accessibility

Text throughout; the slash between two measures is hidden from a screen reader, which reads the measures in turn.
