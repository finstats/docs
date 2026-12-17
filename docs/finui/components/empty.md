---
title: Empty
description: "Says that there is nothing here, why, and what to do about it if anything."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Empty

Says that there is nothing here, why, and what to do about it if anything.

[See it live](https://finui.finstats.no/#/empty){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/empty.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty';
import { RankList } from '@/components/ui/rank-list';

export function Watchlist() {
  const [films, setFilms] = useState<string[]>([]);
  if (films.length) return <RankList rows={films.map((name) => ({ name, value: '2010' }))} />;

  return (
    <EmptyState
      title="Nothing on your list"
      action={<Button variant="primary" onClick={() => setFilms(['Sintel'])}>Add Sintel</Button>}
    >
      Films you mean to watch wait here, the newest first.
    </EmptyState>
  );
}
```

## Import

```tsx
import { EmptyState, EmptyChart } from '@/components/ui/empty';
```

It comes with the rest of [FinUI](../using.md), and is built with [Button](button.md) and [Card](card.md).

## When to use it

Whenever a list, a chart or a page has nothing to show. In a card it loses its frame. `EmptyChart` (and small) for a chart with no data.

**Not for:** An empty state for an error ([error](error.md)), or for something still loading ([skeleton](skeleton.md)). Blaming the reader: say what is true ("No plays in this range"), not what they did wrong.

**Comes as:** with text, with an action, in a card, chart, chart, small.

## More examples

### In a chart's place

```tsx
import { Card } from '@/components/ui/card';
import { EmptyChart } from '@/components/ui/empty';

export function QuietWeek() {
  return <Card title="Plays this week"><EmptyChart>Nobody has watched anything yet this week.</EmptyChart></Card>;
}
```

## Props

One marked * has to be given.

### `<EmptyState>`

What a view says when it has nothing to show, in place of a blank space somebody has to interpret.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `title` * | `ReactNode` | What is true: "No plays in this range". |
| `action` | `ReactNode` | The way out, when there is one: a button, or several in `fui-empty__buttons`. |
| `children` | `ReactNode` | Why there is nothing, or when there will be something. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<EmptyChart>`

A line in the place of a chart that has no data.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `small` | `boolean` | The height of a small chart. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

Plain text. An action is a real button or link.
