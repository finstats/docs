---
title: Top bar
description: "Carries a site’s name and its sections across the top of every page, the one you are in marked."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Top bar

Carries a site’s name and its sections across the top of every page, the one you are in marked.

[See it live](https://finui.finstats.no/#/top-bar){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/top-bar.tsx){ .md-button }

```tsx
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/ui/top-bar';

export function SiteHeader() {
  return (
    <TopBar
      brand={{ name: 'Northwind', href: '#/' }}
      current="guide"
      links={[
        { key: 'guide', href: '#/guide', label: 'Guide' },
        { key: 'blog', href: '#/blog', label: 'Blog' },
        { key: 'about', href: '#/about', label: 'About' },
      ]}
      actions={<Button size="sm" variant="primary" href="#/sign-in">Sign in</Button>}
    />
  );
}
```

## Import

```tsx
import { TopBar } from '@/components/ui/top-bar';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

A website or a small app of a few sections: its name links home, each section is a link, and actions holds what every page needs (a theme switch, sign in).

**Not for:** An app of many pages ([desktop-nav](desktop-nav.md) and [mobile-nav](mobile-nav.md)). Actions that belong to one page.

**Comes as:** with actions, a section marked, on a phone (the links scroll), solid: an app’s own bar, the links on the right.

## Props

One marked * has to be given.

### `<TopBar>`

A site's bar across the top of every page: its name, its sections, and on the right what belongs to every page. It stays as the page scrolls. On a phone its links scroll sideways rather than wrap.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `brand` | `{ name: ReactNode; mark?: ReactNode; href?: string }` |  | The site's name, after its mark (a picture) if it has one, leading home. |
| `links` | `TopBarLink[]` | `[]` | `[{ key, href, label, name }]`: name says in words what an icon for a label means. |
| `current` | `string | null` |  | The key of the section that is open. |
| `lead` | `ReactNode` |  | A control just before the links, such as a search. |
| `actions` | `ReactNode` |  | What belongs to every page: a theme switch, an account. |
| `variant` | `'solid'` |  | An app's own bar: opaque, its links on the right and the open one lifted. |
| `label` | `string` | `'Sections'` | The links' name for a screen reader. |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

#### `TopBarLink`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | What tells it from the others. |
| `href` * | `string` | Where it leads. |
| `label` * | `ReactNode` | Its words. |
| `name` | `string` | What it says in words, when its label is an icon. |

</div>

## Keyboard and accessibility

A `<header>` holding a `<nav>` of links; the open one says `aria-current="page"`.

**States:** the open section (`aria-current="page"`).
