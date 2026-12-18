---
title: Stat card
description: "Shows one statistic as a card: what leads it in a picture, the measure, and the ranked rows beneath."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Stat card

Shows one statistic as a card: what leads it in a picture, the measure, and the ranked rows beneath.

[See it live](https://finui.finstats.no/#/stat-card){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/stat-card.tsx){ .md-button }

```tsx
import { Avatar } from '@/components/ui/avatar';
import { StatCard } from '@/components/ui/stat-card';

const PEOPLE = [
  { name: 'alice', plays: 41 },
  { name: 'bob', plays: 27 },
  { name: 'carol', plays: 12 },
];

export function MostActivePeople() {
  return (
    <StatCard
      title="Most active people"
      column="Plays"
      picture={<Avatar name={PEOPLE[0].name} size={72} />}
      rows={PEOPLE.map(({ name, plays }) => ({ name, value: plays, href: `#/people/${name}` }))}
    />
  );
}
```

## Import

```tsx
import { StatCard, StatCards } from '@/components/ui/stat-card';
```

It comes with the rest of [FinUI](../using.md), and is built with [Poster](poster.md).

## When to use it

A home page of statistics: the most watched shows, the most active people, a library’s counts (ranked={false}).

**Not for:** More than about ten rows (a table sorts them). A single figure ([stat-tile](stat-tile.md)).

**Comes as:** ranked, a list of facts (ranked={false}), with a picture, with art behind it.

## Props

One marked * has to be given.

### `<StatCard>`

One statistic as a card: a picture of what leads it, its name and measure, and the rows, the first one large.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` * | `ReactNode` |  | The statistic. |
| `column` | `ReactNode` |  | What the rows are ranked by: Plays, Users. |
| `rows` * | `StatCardRow[]` |  | `{ name, value, sub?, href? }[]`. |
| `ranked` | `boolean` | `true` | `false` drops the numbers, for a list of facts rather than a ranking. |
| `picture` | `ReactNode` |  | What leads it, on the left: a poster, an avatar, a tile. |
| `art` | `string | null` |  | The address of a picture drawn dimmed behind the whole card. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

#### `StatCardRow`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `ReactNode` | Its name. |
| `value` * | `ReactNode` | Its value. |
| `sub` | `ReactNode` | A word or two under the name. |
| `href` | `string | null` | Where it leads. |

</div>

### `<StatCards>`

A grid of stat cards, as many to a row as the width allows.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

A section with its own heading; the ranking is an ordered list, the art decoration.

**States:** the first row is large, its value in the accent.
