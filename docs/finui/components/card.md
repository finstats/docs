---
title: Card
description: "A surface for one thing: a heading, an optional line under it, actions on the right, and a body."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Card

A surface for one thing: a heading, an optional line under it, actions on the right, and a body.

[See it live](https://finui.finstats.no/#/card){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/card.tsx){ .md-button }

```tsx
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function LastBackupCard() {
  return (
    <Card
      title="Last backup"
      sub="Every night at 03:00"
      actions={<Button size="sm">Back up now</Button>}
    >
      <p>Finished last night in 12 seconds. The seven newest are kept.</p>
    </Card>
  );
}
```

## Import

```tsx
import { Card, ChartCard } from '@/components/ui/card';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Button](button.md).

## When to use it

One card per question a page answers. Flush when the body is a table or a list with its own edges. `ChartCard` when the same data reads as a chart and as a table.

**Not for:** Cards inside cards. A card for a single number ([`StatTile`](stat-tile.md)). Folding a card away: content stays visible, and long pages get a list to jump with.

**Comes as:** plain, with sub and actions, flush, a link (the whole card), `ChartCard` (chart ⇄ table).

## More examples

### Around a table

`flush` takes the body's padding away, so the table's own lines reach the card's edges.

```tsx
import { Card } from '@/components/ui/card';
import { PlainTable } from '@/components/ui/data-table';

const LIBRARIES = [
  { name: 'Films', titles: 214, size: '1.2 TB' },
  { name: 'Shows', titles: 38, size: '860 GB' },
];

export function LibrariesCard() {
  return (
    <Card title="Libraries" flush>
      <PlainTable
        rows={LIBRARIES}
        rowKey={(library) => library.name}
        columns={[
          { key: 'name', header: 'Library', rowHeader: true, cell: (library) => library.name },
          { key: 'titles', header: 'Titles', align: 'right', cell: (library) => library.titles },
          { key: 'size', header: 'Size', align: 'right', cell: (library) => library.size },
        ]}
      />
    </Card>
  );
}
```

### A chart, or its table

`ChartCard` holds both, with a button that goes from one to the other.

```tsx
import { BarChart } from '@/components/ui/bar-chart';
import { ChartCard } from '@/components/ui/card';
import { ChartTable } from '@/components/ui/data-table';

const DAYS = [{ day: 'Fri', plays: 22 }, { day: 'Sat', plays: 31 }, { day: 'Sun', plays: 27 }];

export function WeekendCard() {
  return (
    <ChartCard
      title="Plays this weekend"
      chart={
        <BarChart
          title="Plays"
          categories={DAYS.map(({ day }) => day)}
          series={[{ name: 'Plays', values: DAYS.map(({ plays }) => plays) }]}
        />
      }
      table={
        <ChartTable
          rows={DAYS}
          rowKey={({ day }) => day}
          columns={[
            { key: 'day', header: 'Day', cell: ({ day }) => day },
            { key: 'plays', header: 'Plays', align: 'right', cell: ({ plays }) => plays },
          ]}
        />
      }
    />
  );
}
```

## Props

One marked * has to be given.

### `<Card>`

A surface that holds one thing (a chart, a list, a form), with a heading, a line under it and actions on the right.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `ReactNode` | The heading. |
| `sub` | `ReactNode` | A line under the title. |
| `actions` | `ReactNode` | What stands on the right of the title. |
| `flush` | `boolean` | The body reaches the card's edges: for a table or a list that draws its own. |
| `href` | `string` | Makes the whole card a link: an entry of an index, a way into what it names. |
| `ref` | `Ref<HTMLElement>` | The element it draws. |

</div>

Everything a `<section>` takes; an id makes it a place a link can land.

### `<ChartCard>`

A card whose body flips between a chart and a table of the same data.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `controls` | `ReactNode` | What stands before the switch between the two: a choice of measure, a legend. |
| `chart` * | `ReactNode` | The chart. |
| `table` | `ReactNode` | The same data as a table; without one there is nothing to switch to. |
| `title` | `ReactNode` | Its heading. |
| `sub` | `ReactNode` | A line under the title. |
| `flush` | `boolean` | The body reaches the card's edges: for a table or a list that draws its own. |
| `ref` | `Ref<HTMLElement>` | The element it draws. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

A `<section>` with an `<h2>` heading. `ChartCard`’s switch is a toggle button (`aria-pressed`) whose label says what it shows next.

**States:** is-hit (a link landed on it, marked for a moment).
