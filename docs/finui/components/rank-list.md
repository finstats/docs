---
title: Rank list
description: "Lists the most of something in order, with the figure each was ranked by."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Rank list

Lists the most of something in order, with the figure each was ranked by.

[See it live](https://finui.finstats.no/#/rank-list){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/rank-list.tsx){ .md-button }

```tsx
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { RankList } from '@/components/ui/rank-list';

const PEOPLE = [
  { name: 'alice', hours: 20, plays: 40 },
  { name: 'bob', hours: 14, plays: 29 },
  { name: 'carol', hours: 8, plays: 18 },
];

export function WhoWatchedMost() {
  return (
    <Card title="Who watched" sub="By watch time">
      <RankList
        rows={PEOPLE.map(({ name, hours, plays }) => ({
          name,
          href: `#/people/${name}`,
          thumb: <Avatar name={name} size={36} />,
          value: `${hours}h`,
          note: `${plays} plays`,
        }))}
      />
    </Card>
  );
}
```

## Import

```tsx
import { RankList } from '@/components/ui/rank-list';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Most watched titles, people, libraries: ten or so rows, each a link to its own page.

**Not for:** A list that is not ranked (use a plain list). More than about fifteen rows (a table sorts).

**Comes as:** with posters, with avatars, without pictures.

## Props

One marked * has to be given.

### `<RankList>`

The most of something, in order: a number, a picture, a name, and on the right the figure it was ranked by.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `rows` * | `RankRow[]` | In order, the most first. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

#### `RankRow`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `ReactNode` | Its name. |
| `value` * | `ReactNode` | The figure it was ranked by; a node draws itself. |
| `note` | `ReactNode` | A smaller figure under the value. |
| `sub` | `ReactNode` | A line under the name. Without one the name sits in the middle of the row, beside its picture. |
| `thumb` | `ReactNode` | A picture: a `<Poster>`, an `<Avatar>`. |
| `href` | `string | null` | Where it leads. |

</div>

## Keyboard and accessibility

An ordered list: the order is the ranking. The name is the link.
