---
title: Breadcrumb
description: "Says where a page sits: the places above it, each a link, and the page itself last."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Breadcrumb

Says where a page sits: the places above it, each a link, and the page itself last.

[See it live](https://finui.finstats.no/#/breadcrumb){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/breadcrumb.tsx){ .md-button }

```tsx
import { Breadcrumb } from '@/components/ui/breadcrumb';

export function EpisodeTrail() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', href: '#/' },
        { label: 'Libraries', href: '#/libraries' },
        { label: 'Shows', href: '#/libraries/shows' },
        { label: 'Low Orbit', href: '#/shows/low-orbit' },
        { label: 'Season 2', href: '#/shows/low-orbit/2' },
        { label: 'Episode 5' },
      ]}
    />
  );
}
```

## Import

```tsx
import { Breadcrumb } from '@/components/ui/breadcrumb';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Pages deep in a hierarchy: an episode in a season in a show in a library. `max` keeps a long trail to its first place and its last ones.

**Not for:** A flat site (the [top-bar](top-bar.md) says where you are). The history of where somebody has been (that is the browser’s Back).

**Comes as:** short, long, shortened, shortened, then shown whole.

## Props

One marked * has to be given.

### `<Breadcrumb>`

Where a page sits: the places above it as links, and the page itself.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` * | `BreadcrumbItem[]` |  | The places above the page, and last the page itself, which is not a link. |
| `max` | `number` | `4` | How many a long trail keeps: its first place and its last ones. The rest wait behind an ellipsis. |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

#### `BreadcrumbItem`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `label` * | `ReactNode` | Its words. |
| `href` | `string` | Where it leads. |

</div>

## Keyboard and accessibility

A `<nav>` named Breadcrumb holding an ordered list; the page itself says `aria-current="page"`; the ellipsis is a button named "Show every place".

**States:** the page itself (`aria-current="page"`).
