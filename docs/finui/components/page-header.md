---
title: Page header
description: "Names the page and says in a line what it shows."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Page header

Names the page and says in a line what it shows.

[See it live](https://finui.finstats.no/#/page-header){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/page-header.tsx){ .md-button }

```tsx
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';

export function LibrariesHeader() {
  return (
    <PageHeader
      title="Libraries"
      sub="What is on the server, and how much of it gets watched"
      right={<Badge>3 libraries</Badge>}
    />
  );
}
```

## Import

```tsx
import { PageHeader, SectionHeader } from '@/components/ui/page-header';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

At the top of every page: an `<h1>` title, a sub line, and on the right what describes the whole page (chips, artwork).

**Not for:** Buttons that act on one card (they belong to that card). A second `<h1>`.

**Comes as:** title, with a sub line, with something on the right, a section (`SectionHeader`, an `<h2>`).

## Props

One marked * has to be given.

### `<PageHeader>`

A page's name, its one `<h1>`.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `title` * | `ReactNode` | The page’s name. |
| `sub` | `ReactNode` | A line under it: what the page shows. |
| `right` | `ReactNode` | What belongs on its right and describes the whole page: chips, a picture. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<SectionHeader>`

The same one level down: a part of the page, under its `<h1>`.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `title` * | `ReactNode` | Its heading. |
| `sub` | `ReactNode` | A line under it: what the page shows. |
| `right` | `ReactNode` | What belongs on its right and describes the whole page: chips, a picture. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

The page’s one `<h1>`; `SectionHeader` is an `<h2>` under it.
