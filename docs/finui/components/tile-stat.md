---
title: Tile stat
description: "Shows one thing as a coloured tile or a picture, its name, and a figure in large numbers beside it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Tile stat

Shows one thing as a coloured tile or a picture, its name, and a figure in large numbers beside it.

[See it live](https://finui.finstats.no/#/tile-stat){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/tile-stat.tsx){ .md-button }

```tsx
import { Avatar } from '@/components/ui/avatar';
import { Tile, TileStat, TileStats } from '@/components/ui/tile-stat';

export function WhatAndWho() {
  return (
    <TileStats>
      <TileStat picture={<Tile icon="tv" tone="accent" />} name="Living room TV" figure="223" unit="plays" />
      <TileStat picture={<Avatar name="alice" size={48} />} name="alice" figure="41" unit="hours" href="#/people/alice" />
    </TileStats>
  );
}
```

## Import

```tsx
import { Tile, TileStat, TileStats } from '@/components/ui/tile-stat';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

How much each app or person was used, a grid of them; the tile alone marks a kind of app in a list.

**Not for:** A ranking that needs its order read ([rank-list](rank-list.md)). A figure that needs its trend ([stat-tile](stat-tile.md)).

**Comes as:** with a tile, with an avatar, a tile alone, in a grid.

## Props

One marked * has to be given.

### `<Tile>`

A coloured square with an icon on it: it marks a kind of thing at a glance.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `icon` * | `IconName` |  | Any icon. |
| `tone` | `'accent' | 'good' | 'critical' | 'series-2' | 'series-4' | 'neutral'` | `'neutral'` | What it says of the figure, in colour: good, a warning, something wrong. |
| `size` | `number` | `48` | Its width and height, in px. |
| `label` | `string` |  | Its name for a screen reader, for a tile that stands alone. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<TileStat>`

One thing as a tile or a picture, with its name and a figure in large numbers beside it.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `picture` * | `ReactNode` | A `<Tile>`, an `<Avatar>`. |
| `name` * | `ReactNode` | What it is. |
| `figure` * | `ReactNode` | The number, large. |
| `unit` | `ReactNode` | The small word after it: "plays". |
| `href` | `string | null` | Makes the name a link. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<TileStats>`

A grid of them that wraps.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

The tile is decoration beside its name unless it is given a label; the figure is text.
