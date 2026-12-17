---
title: Dropdown menu
description: "Opens a menu of actions under the button that names them."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Dropdown menu

Opens a menu of actions under the button that names them.

[See it live](https://finui.finstats.no/#/dropdown-menu){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/dropdown-menu.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { DropdownMenu } from '@/components/ui/dropdown-menu';

export function PlaylistActions() {
  const [films, setFilms] = useState(3);

  return (
    <>
      <p>Friday evening: {films} films</p>
      <DropdownMenu
        label="Actions"
        items={[
          { label: 'Add a film', icon: 'plus', onSelect: () => setFilms(films + 1) },
          { label: 'Open in a new tab', icon: 'external', href: '#/playlist', newTab: true },
          { separator: true },
          { label: 'Empty it', icon: 'trash', danger: true, disabled: films === 0, onSelect: () => setFilms(0) },
        ]}
      />
    </>
  );
}
```

## Import

```tsx
import { DropdownMenu } from '@/components/ui/dropdown-menu';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Button](button.md) and [Context menu](context-menu.md).

## When to use it

Actions on one thing that do not each earn a button: a row’s “More”, a sort order, an export. It is the context menu’s menu, opened by a button: the same keys, type-ahead and way back.

**Not for:** Choosing a value that stays shown ([picker](picker.md), [segmented](segmented.md), [combobox](combobox.md)). Navigating a site ([top-bar](top-bar.md), [sections](sections.md)).

**Comes as:** a button with words, an icon alone, primary, small.

## More examples

### An icon alone

The label is then its name for a screen reader.

```tsx
import { DropdownMenu } from '@/components/ui/dropdown-menu';

export function RowMenu({ onRemove }: { onRemove?: () => void }) {
  return (
    <DropdownMenu
      iconOnly
      icon="moreHorizontal"
      variant="ghost"
      size="sm"
      label="More for Sintel"
      items={[
        { label: 'Open', icon: 'external', href: '#/sintel' },
        { label: 'Remove', icon: 'trash', danger: true, onSelect: onRemove },
      ]}
    />
  );
}
```

## Props

One marked * has to be given.

### `<DropdownMenu>`

A button that opens a menu of actions under it: the context menu's, with its keys, its type-ahead and its way back.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | What the menu is for: the words on its button, or its name with `iconOnly`. |
| `items` * | `MenuRequest['items'] | (() => MenuRequest['items'])` |  | As the context menu takes them; a function is asked each time it opens. |
| `icon` | `IconName | null` |  | Before the words. |
| `iconOnly` | `boolean` |  | An icon button, without words. |
| `className` | `string` |  | On its button. |
| `variant` | `'default' | 'primary' | 'ghost' | 'danger' | 'icon'` | `'default'` | Primary for the one thing a view is for, ghost for the quiet ones, danger for what cannot be undone, icon for an icon alone. |
| `size` | `'sm' | 'md' | 'lg'` |  | Small in a row or beside a title, large for the one thing a page is for. |

</div>

#### `MenuRequest`

A menu to open.

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `items` * | `(MenuItem | null | undefined | false)[]` | What is not there (null, false) is left out, so an item can be written behind a condition. |
| `at` * | `Point` | The point it opens at, in the window's coordinates. |
| `from` | `HTMLElement | null` | What it was opened from: it gets the focus back, and the menu follows it when the page scrolls. |
| `label` | `string` | Its name for a screen reader. |

</div>

#### `MenuAction`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `label` * | `string` | Its words. |
| `icon` | `IconName | null` | Before them. |
| `hint` | `string` | Said quietly at the end of the row: a shortcut. |
| `danger` | `boolean` | Red. |
| `disabled` | `boolean` | Shown, not to be chosen. |
| `onSelect` | `() => void` | What it does. |
| `href` | `string` | A real link, so a middle-click and the status bar's address work on it as on any other. |
| `newTab` | `boolean` | The link opens beside this page. |
| `later` | `Promise<MenuAction | null>` | What it turns out to be: it is drawn waiting until that is known, and goes when there is nothing (null). |

</div>

#### `MenuSeparator`

A line between two groups of items.

<div class="fs-stack fs-props" markdown>

| Field | Type |
| --- | --- |
| `separator` * | `true` |
| `hidden` | `boolean` |

</div>

#### `Point`

<div class="fs-stack fs-props" markdown>

| Field | Type |
| --- | --- |
| `x` * | `number` |
| `y` * | `number` |

</div>

```ts
type MenuItem = MenuAction | MenuSeparator;
```

## Keyboard and accessibility

A button with `aria-haspopup="menu"` and `aria-expanded`; Arrow Down, Enter or Space opens the menu with its first item focused; Esc and Tab close it and give the focus back.

**States:** open (`aria-expanded`), closed.
