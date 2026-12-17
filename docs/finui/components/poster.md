---
title: Poster
description: "Shows a title’s picture, or its initials when it has none."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Poster

Shows a title’s picture, or its initials when it has none.

[See it live](https://finui.finstats.no/#/poster){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/poster.tsx){ .md-button }

```tsx
import { Poster } from '@/components/ui/poster';
import { RankList } from '@/components/ui/rank-list';

const FILMS = [
  { name: 'Big Buck Bunny', watched: '12h 4m' },
  { name: 'Sintel', watched: '6h 50m' },
];

export function MostWatchedFilms() {
  return (
    <RankList
      rows={FILMS.map(({ name, watched }) => ({
        name,
        value: watched,
        thumb: <Poster name={name} size="sm" />,
      }))}
    />
  );
}
```

## Import

```tsx
import { Poster } from '@/components/ui/poster';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Beside a title’s name, at the size the row allows: xs and sm in tables, md and np in cards, lg on a title’s page, grid in a grid, still for a 16:9 picture.

**Not for:** A poster as the only name of a title: it is `aria-hidden`, and the name is written beside it.

**Comes as:** xs, sm, md, np, lg, grid, still, placeholder.

## Props

One marked * has to be given.

### `<Poster>`

A title's picture, or its initials. It is decoration: the title's name is written beside it.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `src` | `string | null` | The picture's address; without one, or when it fails to load, the initials. |
| `name` * | `string` | Gives the initials. |
| `size` | `'xs' | 'sm' | 'md' | 'np' | 'lg' | 'grid'` | Xs and sm in tables, md and np in cards, lg on a title's own page, grid to fill a grid's cell. |
| `still` | `boolean` | A 16:9 picture. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

`aria-hidden` with an empty alt: decoration beside the name.

**States:** loading (lazily), failed → initials.
