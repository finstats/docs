---
title: Search
description: "Search that lives where it was opened (in a menu or in the page), never as a dialog over everything."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Search

Search that lives where it was opened (in a menu or in the page), never as a dialog over everything.

[See it live](https://finui.finstats.no/#/search){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/search.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Icon } from '@/components/ui/icon';
import { SearchPanel } from '@/components/ui/search';

const FILMS = ['Big Buck Bunny', 'Sintel', 'Tears of Steel', 'Cosmos Laundromat', 'Spring'];

export function FilmSearch() {
  const [words, setWords] = useState('');
  const [picked, setPicked] = useState('nothing yet');

  const wanted = words.trim().toLowerCase();
  const rows = FILMS.filter((film) => film.toLowerCase().includes(wanted)).map((film) => ({
    label: film,
    thumb: <span className="fui-search__icon"><Icon name="film" size={15} /></span>,
  }));

  return (
    <div>
      <SearchPanel
        label="Find a film"
        placeholder="Find a film"
        value={words}
        onChange={setWords}
        groups={[{ title: 'Films', rows }]}
        note={`No film is called “${words.trim()}”.`}
        onPick={(row) => setPicked(row.label)}
        onEscape={() => setWords('')}
      />
      <p>Opened: {picked}</p>
    </div>
  );
}
```

## Import

```tsx
import { SearchPanel, grow, shrink } from '@/components/ui/search';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

One at a time. The app finds what the words name (pages at once, the rest when its answer comes) and decides where it lives; `grow()` plays it out of the control that opened it and `shrink()` back into it.

**Not for:** A dialog with a backdrop for it. Finding things in the component: it is given what it shows. Fetching per keystroke without the app’s own debounce.

**Comes as:** in a menu ([desktop-nav](desktop-nav.md), [mobile-nav](mobile-nav.md)), in the page.

## Props

One marked * has to be given.

### `<SearchPanel>`

Search that lives in whatever opened it (a menu, or the page), never in a dialog over everything. The app finds what the words name and gives it as groups of rows; the arrows move through them, Enter opens one, Esc gives up.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | What is typed. Without it the panel keeps the words itself and tells them through onChange. |
| `onChange` | `(words: string) => void` |  | Told each new value. |
| `groups` * | `SearchGroup<Row>[]` |  | What was found for the words so far. A group with no rows is not shown. |
| `note` | `ReactNode` |  | What to say while there is nothing: searching, or what was not found. |
| `onPick` * | `(row: Row, event: MouseEvent | KeyboardEvent) => void` |  | A row was opened. |
| `onEscape` | `() => void` |  | Esc, or the bar's close button. |
| `placeholder` | `string` | `'Search'` | In the empty field. |
| `label` | `string` | `'Search'` | Names the field. |
| `keys` | `boolean` | `true` | What the keys do, at the foot. |
| `autoFocus` | `boolean` | `false` | Takes the focus as it opens. |
| `ref` | `Ref<HTMLDivElement>` |  | The panel, for `grow()` and `shrink()`; `inputRef` is its field. |
| `inputRef` | `RefObject<HTMLInputElement | null>` |  |  |

</div>

#### `SearchGroup<Row>`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `title` * | `string` | Its heading. |
| `rows` | `Row[]` |  |

</div>

#### `SearchRow`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `label` * | `string` | Its words. |
| `sub` | `string` | A quieter line under the label. |
| `thumb` | `ReactNode` | What stands before it: a poster, an avatar, an icon in `fui-search__icon`. |
| `href` | `string` | Where it leads, for the app's onPick; it also tells the rows of a group apart. |
| `keep` | `ReactNode` | A button the row keeps at its end (add to a list). Pressing it does not open the row; Ctrl+Enter presses it. |

</div>

### `grow()`

Draws the search (`show`) and grows it into place. Call it from an event, not from an effect: it renders at once.

```ts
grow(options: GrowOptions): void
```

#### `GrowOptions`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `from` | `Element | null` | The control that opened it. |
| `show` * | `() => void` | Sets the state that draws the search; it is drawn at once. |
| `fresh` | `boolean` | The host was not there before: the search grows out of `from`, not out of the host as it was. |
| `host` * | `RefObject<HTMLElement | null>` | The shape that moves: the menu the search lives in, or the panel itself. |
| `panel` * | `RefObject<HTMLElement | null>` | The `<SearchPanel>`'s element. |
| `ghost` | `(() => HTMLElement) | null` | Lays a snapshot of what the search grows out of over it, and answers it. |

</div>

### `shrink()`

Closes the search back into what it grew out of, then hides it. When the promise is kept, the panel can be taken away.

```ts
shrink(options: ShrinkOptions): Promise<void>
```

#### `ShrinkOptions`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `to` | `Element | null` | The control it goes back into, when `gone`. |
| `show` * | `() => void` | Sets the state that lays the search out, and the one that brings back what was there. The panel stays drawn in both. |
| `hide` * | `() => void` |  |
| `gone` | `boolean` | The host goes with the search: it closes into `to`, not into the host as it was. |
| `host` * | `RefObject<HTMLElement | null>` | The shape that moves: the menu the search lives in, or the panel itself. |
| `panel` * | `RefObject<HTMLElement | null>` | The `<SearchPanel>`'s element. |
| `ghost` | `(() => HTMLElement) | null` | Lays a snapshot of what the search grows out of over it, and answers it. |

</div>

## Keyboard and accessibility

A combobox over a listbox: the arrows move `aria-activedescendant` through the rows, Enter opens, Esc gives up and the app returns the focus to what had it when search opened: the control pressed, or the place a shortcut was pressed in. Rows say `aria-selected`. Still with reduced motion.

**States:** is-active: the row Enter opens (`aria-activedescendant`), nothing found, or a note while searching, a row that keeps a control: Ctrl+Enter presses it.
