---
title: Combobox
description: "Chooses one or several things from a list too long to show all at once."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Combobox

Chooses one or several things from a list too long to show all at once.

[See it live](https://finui.finstats.no/#/combobox){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/combobox.tsx){ .md-button }

```tsx
import { useEffect, useState } from 'react';
import { Combobox, type ComboboxOption } from '@/components/ui/combobox';

/** Stands in for a request to your server. */
async function fetchPeople(): Promise<ComboboxOption[]> {
  return ['alice', 'bob', 'carol', 'dave'].map((name) => ({ value: name, label: name }));
}

export function WatchedBy() {
  const [people, setPeople] = useState<ComboboxOption[]>();
  const [chosen, setChosen] = useState('');

  useEffect(() => {
    fetchPeople().then(setPeople);
  }, []);

  return (
    <div>
      <Combobox label="User" allLabel="Everyone" options={people} value={chosen} onChange={setChosen} multiple />
      <p>Showing what {chosen ? chosen.split(',').join(' and ') : 'everyone'} watched.</p>
    </div>
  );
}
```

## Import

```tsx
import { Combobox, MultiSelect } from '@/components/ui/combobox';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Popover](popover.md).

## When to use it

Someone out of the household; anything with a search box’s worth of options. `MultiSelect` for a handful you tick (media types, trackers).

**Not for:** Two to six options that fit in a row ([segmented](segmented.md)). A free text field.

**Comes as:** single, searchable, several (multiple), `MultiSelect`: ticked, no search.

## More examples

### One of a long list

The field narrows it as you type. Every component that holds a value takes `defaultValue` when the page has no need to know it at every moment.

```tsx
import { Combobox } from '@/components/ui/combobox';

const FILMS = ['Agent 327', 'Big Buck Bunny', 'Caminandes', 'Cosmos Laundromat', 'Elephants Dream', 'Sintel', 'Spring'];

export function FilmPicker() {
  return (
    <Combobox
      label="Film"
      allLabel="Any film"
      iconName="film"
      options={FILMS.map((name) => ({ value: name, label: name }))}
      defaultValue="Sintel"
    />
  );
}
```

## Props

One marked * has to be given.

### `<Combobox>`

One choice (or several) out of a list too long to show: a button that names the choice, and a list that opens under it.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` | `ComboboxOption[]` | `[]` | What can be chosen; while it is not known yet (a list still being fetched), leave it out. |
| `value` | `string` |  | The value chosen, several of them with commas between, as an address holds them; '' for all of them. |
| `defaultValue` | `string` | `''` | The value to begin with, for a combobox that holds its own state. |
| `onChange` | `(value: string) => void` |  | Told each new value. |
| `label` | `string` | `'User'` | What is chosen: "User". The button's name to a screen reader. |
| `allLabel` | `string` | `'All users'` | What the button says while nothing is chosen, and the choice that clears the rest. |
| `placeholder` | `string` | `'All users'` | What the button says while it has a value whose name is not known. |
| `multiple` | `boolean` | `false` | Several can be ticked, and the list stays open meanwhile. |
| `searchable` | `boolean` | `true` | A field over the list narrows it as you type. |
| `iconName` | `IconName | null` | `'user'` | The icon before the words; null for none. |

</div>

#### `ComboboxOption`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `value` * | `string` | Its value. |
| `label` * | `string` | Its words. |

</div>

### `<MultiSelect>`

A known handful, ticked rather than chosen: media types, play methods. No search: for four options it is only noise.

It takes the props of `<Combobox>`, but for `placeholder`, `multiple` and `searchable`.

A Combobox’s: a handful, `ticked`, with no field.

## Keyboard and accessibility

The button says `aria-haspopup="listbox"` and `aria-expanded`; the search is `role="combobox"` with `aria-activedescendant`; `options` are `role="option"` with `aria-selected`. Arrows, Enter, and Esc to close (which stops there and goes no further back).

**States:** closed, open, has a value, nothing found.
