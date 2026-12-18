---
title: Context menu
description: "What can be done to the thing under the pointer, in a menu that grows out of the point that was pressed."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Context menu

What can be done to the thing under the pointer, in a menu that grows out of the point that was pressed.

[See it live](https://finui.finstats.no/#/context-menu){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/context-menu.tsx){ .md-button }

```tsx
import { useRef, useState } from 'react';
import { ContextMenu } from '@/components/ui/context-menu';

const FILMS = ['Big Buck Bunny', 'Sintel', 'Tears of Steel'];

export function FilmList() {
  const list = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState<string[]>([]);

  return (
    <>
      <ul ref={list}>
        {FILMS.map((film) => <li key={film} data-film={film} tabIndex={0}>{film}{seen.includes(film) && ' (seen)'}</li>)}
      </ul>
      <ContextMenu
        within={list}
        resolve={(target) => {
          const row = target.closest<HTMLElement>('[data-film]');
          const film = row?.dataset.film;
          if (!film) return null;
          return {
            from: row,
            label: `Actions for ${film}`,
            items: [
              { label: 'Mark as seen', icon: 'check', disabled: seen.includes(film), onSelect: () => setSeen([...seen, film]) },
              { label: 'Copy the name', icon: 'copy', onSelect: () => navigator.clipboard.writeText(film) },
            ],
          };
        }}
      />
    </>
  );
}
```

## Import

```tsx
import {
  ContextMenu, Menu, MenuCard, closeMenu, menuOpen,
} from '@/components/ui/context-menu';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

One `<ContextMenu resolve>` for a whole app: `resolve(target)` answers `{ items, from, label }` for what it knows and null for the rest. `<Menu>` opens one by hand, as the dropdown menu does.

**Not for:** The only way to an action: everything in a context menu is also somewhere a click or a tap finds without knowing to right-click. And never in a field, where the browser’s own menu is the one wanted.

**Comes as:** links and actions, with icons, a separator, a dangerous action, an item that waits to learn what it is.

## Props

One marked * has to be given.

### `<ContextMenu>`

What can be done to the thing under the pointer. A right-click, a long-press on a touch screen, or the keyboard's menu key (Shift+F10) opens it; Shift with a right-click is left to the browser, whose own menu is still a click away.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `resolve` * | `(target: Element) => Pick<MenuRequest, 'items' | 'from' | 'label'> | null` | What the element pressed offers, or null for the browser's own menu (text in a field, a picture to save). `from` is the thing it belongs to: the element pressed, unless told otherwise. |
| `within` | `RefObject<HTMLElement | null>` | Where it answers. Without it, the whole document: an app draws one, and every link on every page has a menu. |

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

### `<Menu>`

A menu that grows out of a point and folds back into it: what a context menu and a dropdown menu open.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `menu` * | `MenuRequest | null` | The menu to show, or null for none. Keep one request for as long as that menu is open. |
| `onClose` * | `() => void` | It is closing, however it went. |

</div>

### `<MenuCard>`

A menu as it looks open, held in place in a page.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `label` * | `string` | Its name. |
| `items` * | `MenuRequest['items']` | The menu as it looks open, held in a page. |

</div>

### `closeMenu()`

Close the menu on screen, whoever opened it (the page under it is going, say).

```ts
closeMenu(how: Closing = {}): void
```

#### `Closing`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `restore` | `boolean` | The focus goes back to what it was opened from: Esc, Tab, a choice. |
| `instant` | `boolean` | Gone at once, without folding. |

</div>

### `menuOpen()`

Is a menu on screen?

```ts
menuOpen(): boolean
```

## Keyboard and accessibility

`role="menu"` with `role="menuitem"` rows; the first takes the focus; arrows, Home, End and type-ahead move; Enter or Space chooses; Esc and Tab close and hand the focus back. The keyboard’s menu key and Shift+F10 open it on the focused element.

**States:** opening (grows out of the point), an item focused, closing (folds back into it).
