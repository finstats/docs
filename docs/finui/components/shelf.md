---
title: Shelf
description: "Lays out a row of cards that goes on past the edge, moved by hand or a page at a time by its arrows and keys."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Shelf

Lays out a row of cards that goes on past the edge, moved by hand or a page at a time by its arrows and keys.

[See it live](https://finui.finstats.no/#/shelf){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/shelf.tsx){ .md-button }

```tsx
import { Card } from '@/components/ui/card';
import { MediaCard } from '@/components/ui/media-card';
import { Poster } from '@/components/ui/poster';
import { ShelfArrows, ShelfRow, useShelf } from '@/components/ui/shelf';

const FILMS = ['Big Buck Bunny', 'Sintel', 'Tears of Steel', 'Cosmos Laundromat', 'Elephants Dream', 'Spring', 'Agent 327'];

export function RecentlyAdded() {
  const shelf = useShelf('Recently added');

  return (
    <Card title="Recently added" actions={!shelf.fits && <ShelfArrows shelf={shelf} />}>
      <ShelfRow shelf={shelf}>
        {FILMS.map((name) => (
          <MediaCard key={name} href="#" poster={<Poster name={name} size="md" />} name={name} />
        ))}
      </ShelfRow>
    </Card>
  );
}
```

## Import

```tsx
import { Shelf, useShelf, ShelfRow, ShelfArrows } from '@/components/ui/shelf';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Recently added, coming up, a person’s films: many of one kind, browsed rather than read. Each child is a card (a [`MediaCard`](media-card.md), a Poster). useShelf, with `ShelfRow` and `ShelfArrows`, when the arrows stand somewhere else, such as a card’s actions.

**Not for:** Everything there is (a grid with a way to page or filter). Scroll snapping: a short wheel notch springs back and the row barely moves.

**Comes as:** with arrows, without, the arrows placed by the page (useShelf).

## More examples

### With its own name and arrows

```tsx
import { Poster } from '@/components/ui/poster';
import { Shelf } from '@/components/ui/shelf';

const FILMS = ['Big Buck Bunny', 'Sintel', 'Tears of Steel', 'Cosmos Laundromat', 'Elephants Dream', 'Spring', 'Agent 327'];

export function ComingUp() {
  return (
    <Shelf label="Coming up" arrows>
      {FILMS.map((name) => <Poster key={name} name={name} size="md" />)}
    </Shelf>
  );
}
```

## Props

One marked * has to be given.

### `<Shelf>`

A named row of cards that goes on past the edge, moved by hand, by its arrows or by the keys.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | Its name, written above the row. |
| `arrows` | `boolean` | `true` | The two buttons beside the name. |
| `children` | `ReactNode` |  | The cards, one child each. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `useShelf()`

One shelf in two pieces, for a row whose arrows stand somewhere else, such as a card's actions:

const shelf = useShelf('Recently added'); \<Card `title="Recently added"` actions={!shelf.fits && `<ShelfArrows shelf={shelf} />`}> `<ShelfRow shelf={shelf}>`{cards}`</ShelfRow>` `</Card>`

```ts
useShelf(label: string): ShelfState
```

### `<ShelfRow>`

The row itself. No scroll snapping: with it a short wheel notch springs back and the row barely moves.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `shelf` * | `ShelfState` | What useShelf gave. |
| `children` | `ReactNode` | The cards, one child each. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

#### `ShelfState`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `label` * | `string` | Its words. |
| `row` * | `RefObject<HTMLUListElement | null>` |  |
| `atStart` * | `boolean` |  |
| `atEnd` * | `boolean` |  |
| `fits` * | `boolean` | Every card is in view: there is nowhere to go, so the arrows may be left out. |
| `glide` * | `(direction: 1 | -1) => void` | Glides a page of whole cards on (1) or back (-1). |
| `measure` * | `() => void` | Reads again where the row stands. |

</div>

### `<ShelfArrows>`

The two buttons that glide a shelf a page of whole cards at a time.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `shelf` * | `ShelfState` | What useShelf gave. |
| `className` | `string` | A class of yours, beside its own. |

</div>

## Keyboard and accessibility

A section named by its label; the row is focusable and named too: the arrow keys move it a card, Home and End to its ends; the buttons say `aria-disabled` at an end.

**States:** at the start (back unavailable), at the end (on unavailable).
