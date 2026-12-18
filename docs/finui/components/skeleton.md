---
title: Skeleton
description: "Holds the place of what is loading, in its shape, so the page does not jump when it arrives."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Skeleton

Holds the place of what is loading, in its shape, so the page does not jump when it arrives.

[See it live](https://finui.finstats.no/#/skeleton){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/skeleton.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SkeletonCard } from '@/components/ui/skeleton';

export function NotesCard() {
  const [loading, setLoading] = useState(true);
  if (loading) {
    return (
      <>
        <SkeletonCard height={64} />
        <Button variant="ghost" onClick={() => setLoading(false)}>Let it arrive</Button>
      </>
    );
  }

  return <Card title="Notes"><p>Friday: Sintel, then Tears of Steel.</p></Card>;
}
```

## Import

```tsx
import {
  SkeletonLine, SkeletonBlock, SkeletonRows, SkeletonTable, SkeletonTiles,
  SkeletonCard, Skeleton,
} from '@/components/ui/skeleton';
```

It comes with the rest of [FinUI](../using.md), and is built with [Card](card.md) and [Stat tile](stat-tile.md).

## When to use it

As a view’s first paint when loading is slow. Shaped like what comes: `rows` for a list, a block for a chart, tiles for tiles.

**Not for:** A skeleton that flashes for a moment (wait before showing one). A skeleton for something that failed ([error](error.md)) or is empty ([empty](empty.md)).

**Comes as:** line, block, rows, table, tiles, card with a block, card with rows.

## More examples

### In the shape of what comes

As many rows and tiles as there will be, so that nothing moves when the answer arrives.

```tsx
import { Card } from '@/components/ui/card';
import { SkeletonRows, SkeletonTiles } from '@/components/ui/skeleton';

export function DashboardWaiting() {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <SkeletonTiles count={3} three />
      <Card title="Most watched"><SkeletonRows count={4} /></Card>
    </div>
  );
}
```

## Props

### `<SkeletonLine>`

A line of text.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `width` | `string | number` | `'60%'` | A line of text. |
| `height` | `number` | `12` | A line of text. |

</div>

### `<SkeletonBlock>`

A chart, or a picture.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `height` | `number` | `120` | A chart or a picture. |

</div>

### `<SkeletonRows>`

A list: a picture and two lines, some rows of it (at most five).

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `count` | `number` | `5` | A list, at most five rows of it. |

</div>

### `<SkeletonTable>`

A table, some rows of it (at most five).

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `count` | `number` | `5` | A table, at most five rows of it. |

</div>

### `<SkeletonTiles>`

A row of stat tiles. Each is the tile it becomes, with a bar where each text will be, so the row keeps its height when the numbers come. Give it the look of the row it stands in for: `three`, `quiet`, a class.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `count` | `number` | `4` | A row of stat tiles. |
| `hint` | `boolean` | `true` | `false` when the tiles to come have no line under the number. |
| `three` | `boolean` |  | Three of them, a little wider. |
| `quiet` | `boolean` |  | Smaller and without a ground: figures that support rather than lead. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<SkeletonCard>`

A card with a chart in it, or a list.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `height` | `number` | `240` | The height of the block in it: a chart. |
| `rows` | `number` |  | A list of this many rows in place of the block. |
| `title` | `boolean` | `true` | `false` for a card without a heading. |

</div>

### `<Skeleton>`

The shape of something that is coming, in grey, at the size its class or its style gives it.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

Decorative: the view around it says it is loading where that matters.

**States:** breathes; holds still with reduced motion.
