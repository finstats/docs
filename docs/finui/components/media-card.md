---
title: Media card
description: "Shows a title as its poster, its name and a line under it, the whole card leading to it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Media card

Shows a title as its poster, its name and a line under it, the whole card leading to it.

[See it live](https://finui.finstats.no/#/media-card){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/media-card.tsx){ .md-button }

```tsx
import { MediaCard, MediaGrid } from '@/components/ui/media-card';
import { Poster } from '@/components/ui/poster';

const FILMS = [
  { id: 1, name: 'Big Buck Bunny', year: 2008 },
  { id: 2, name: 'Sintel', year: 2010 },
  { id: 3, name: 'Tears of Steel', year: 2012 },
];

export function FilmLibrary() {
  return (
    <MediaGrid>
      {FILMS.map(({ id, name, year }) => (
        <MediaCard
          key={id}
          href={`#/films/${id}`}
          poster={<Poster name={name} size="grid" />}
          name={name}
          sub={year}
        />
      ))}
    </MediaGrid>
  );
}
```

## Import

```tsx
import { MediaCard, MediaGrid } from '@/components/ui/media-card';
```

It comes with the rest of [FinUI](../using.md), and is built with [Poster](poster.md).

## When to use it

A grid of titles: what was added, everything in a library.

**Not for:** A row of titles that scrolls sideways ([shelf](shelf.md)). A card with buttons inside it: the card is one link.

**Comes as:** in a grid.

## Props

One marked * has to be given.

### `<MediaCard>`

A title as its poster with its name and a line under it, the whole card a link.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `href` | `string | null` | Where it leads; without one (a title that is gone) the card is no link. |
| `poster` * | `ReactNode` | A `<Poster size="grid">`. |
| `name` * | `ReactNode` | The title. |
| `sub` | `ReactNode` | A line under the name. |

</div>

Everything an `<a>` takes.

### `<MediaGrid>`

A list of cards in a grid, as many to a row as the width allows. Each child is an item of it.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

One link per card, named by the title; the poster is decoration.

**States:** hover and focus outline the poster.
