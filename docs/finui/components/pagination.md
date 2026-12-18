---
title: Pagination
description: "Says which part of a long list is shown, and moves to the part before or after."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Pagination

Says which part of a long list is shown, and moves to the part before or after.

[See it live](https://finui.finstats.no/#/pagination){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/pagination.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Pagination } from '@/components/ui/pagination';

const TITLES = Array.from({ length: 23 }, (_, i) => `Episode ${i + 1}`);
const PER_PAGE = 5;

export function EpisodePages() {
  const [page, setPage] = useState(1);
  const shown = TITLES.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <ul>{shown.map((title) => <li key={title}>{title}</li>)}</ul>
      <Pagination page={page} perPage={PER_PAGE} total={TITLES.length} onPage={setPage} />
    </div>
  );
}
```

## Import

```tsx
import { Pagination } from '@/components/ui/pagination';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Button](button.md).

## When to use it

Under a list the server pages (an activity log, an audit log). The list itself is sorted and filtered on the server.

**Not for:** A list that fits on one page. Infinite scrolling where somebody needs to come back to a place (a page number is a place).

**Comes as:** first page, middle, last page.

## Props

One marked * has to be given.

### `<Pagination>`

Which part of a long list is shown, and the pages around it.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `page` * | `number` | The page shown, from 1. |
| `perPage` * | `number` | How many on a page. |
| `total` * | `number` | How many there are on all the pages. |
| `onPage` * | `(page: number) => void` | Only ever asked for a page that exists. |

</div>

## Keyboard and accessibility

A `<nav aria-label="Pagination">`; the buttons are named Previous page and Next page.

**States:** an edge button is `aria-disabled`: shown, not pressable.
