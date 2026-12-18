---
title: Bar list
description: "Ranks things by an amount, each row’s bar as long as its share of the largest."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Bar list

Ranks things by an amount, each row’s bar as long as its share of the largest.

[See it live](https://finui.finstats.no/#/bar-list){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/bar-list.tsx){ .md-button }

```tsx
import { BarList } from '@/components/ui/bar-list';

const MOST_WATCHED = [
  { name: 'Big Buck Bunny', value: 412, href: '#bunny', note: 'Film' },
  { name: 'Sintel', value: 238, href: '#sintel', note: 'Film' },
  { name: 'Caminandes', value: 190, href: '#caminandes', note: 'Show' },
  { name: 'Spring', value: 96 },
  { name: 'Elephants Dream', value: 41 },
  { name: 'Cosmos Laundromat', value: 22 },
];

export function MostWatched() {
  return <BarList items={MOST_WATCHED} max={5} format={(plays) => `${plays} plays`} />;
}
```

## Import

```tsx
import { BarList } from '@/components/ui/bar-list';
```

It comes with the rest of [FinUI](../using.md), and is built with [Chart](chart.md).

## When to use it

The clients people watch on, the most watched titles, the busiest people: a list read top-down, with the amount beside each name. `max` keeps it short; the rest are summed into one row.

**Not for:** Amounts over time ([bar-chart](bar-chart.md), [line-chart](line-chart.md)). Parts of one whole that should add to 100% ([donut-chart](donut-chart.md)).

**Comes as:** plain, with links, with a note per row, more than fit (And N more).

## Props

One marked * has to be given.

### `<BarList>`

Things ranked by an amount, each with a bar as long as its share of the largest.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` * | `readonly BarListItem[]` |  | In any order: the largest comes first. |
| `format` | `(value: number) => ReactNode` | `compact` | How a value is written. |
| `max` | `number` | `8` | The most rows; past it, the smallest are summed into "And N more". |

</div>

#### `BarListItem`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `value` * | `number` | Its value. |
| `href` | `string` | Where the row leads. |
| `note` | `ReactNode` | A quiet word beside the name. |

</div>

## Keyboard and accessibility

An ordered list: rank, name and value are text, read in order; the bar is decoration (`aria-hidden`).
