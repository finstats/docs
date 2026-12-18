---
title: Chip
description: "One value in a small rounded frame: a genre, a filter in force, an option that is on or off."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Chip

One value in a small rounded frame: a genre, a filter in force, an option that is on or off.

[See it live](https://finui.finstats.no/#/chip){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/chip.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { ChipSet, RemovableChip } from '@/components/ui/chip';

export function FiltersInForce() {
  const [filters, setFilters] = useState(['Kind: Movies', 'Year: 2008', 'Watched by alice']);
  const remove = (filter: string) => setFilters(filters.filter((other) => other !== filter));

  if (!filters.length) return <p>Everything is shown.</p>;
  return (
    <ChipSet>
      {filters.map((filter) => (
        <RemovableChip key={filter} removeLabel={`Remove “${filter}”`} onRemove={() => remove(filter)}>
          {filter}
        </RemovableChip>
      ))}
    </ChipSet>
  );
}
```

## Import

```tsx
import {
  Chip, ChipButton, ChipToggle, ChipChoice, RemovableChip, ChipSet,
} from '@/components/ui/chip';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Several short values in a row (`ChipSet`). A filter that is applied, with its × to take it off. Options that switch independently (`ChipToggle`, `aria-pressed`).

**Not for:** One of several mutually exclusive choices ([segmented](segmented.md)). A state the user cannot change ([badge](badge.md)). Long sentences.

**Comes as:** plain, mono, button, toggle (pressed / not), choice (one of several), removable, group, in a set.

## More examples

### On or off, one by one

Each `ChipToggle` is a filter of its own, whatever the others are.

```tsx
import { useState } from 'react';
import { ChipSet, ChipToggle } from '@/components/ui/chip';

const GENRES = ['Animation', 'Comedy', 'Fantasy', 'Science fiction'];

export function GenreFilter() {
  const [chosen, setChosen] = useState<string[]>(['Animation']);

  return (
    <ChipSet>
      {GENRES.map((genre) => (
        <ChipToggle
          key={genre}
          pressed={chosen.includes(genre)}
          onChange={(on) => setChosen(on ? [...chosen, genre] : chosen.filter((other) => other !== genre))}
        >
          {genre}
        </ChipToggle>
      ))}
    </ChipSet>
  );
}
```

### One of several

```tsx
import { useState } from 'react';
import { ChipChoice } from '@/components/ui/chip';

export function RangeChoice() {
  const [days, setDays] = useState(30);

  return (
    <ChipChoice
      label="Range"
      value={days}
      onChange={setDays}
      options={[{ value: 7, label: 'A week' }, { value: 30, label: 'A month' }, { value: 365, label: 'A year' }]}
    />
  );
}
```

## Props

One marked * has to be given.

### `<Chip>`

One value in a small rounded frame: a genre, a codec.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `mono` | `boolean` | A value written as code: an identifier, a codec. |
| `group` | `boolean` | Several people or things as one: "Watched together". |

</div>

Everything a `<span>` takes: `title`, `className`.

### `<ChipButton>`

A chip that does something, like showing only its kind.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `mono` | `boolean` | Written as code. |
| `ref` | `Ref<HTMLButtonElement>` | The element it draws. |

</div>

Everything a `<button>` takes: `onClick`, `title`.

### `<ChipToggle>`

A chip that is on or off, whatever the others are.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `pressed` | `boolean` |  | On or off. |
| `defaultPressed` | `boolean` | `false` | Starts on, for a chip that holds its own state. |
| `onChange` | `(pressed: boolean) => void` |  | Told each new value. |
| `mono` | `boolean` |  | Written as code. |
| `ref` | `Ref<HTMLButtonElement>` |  | The element it draws. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<ChipChoice>`

One of several, as a row of chips: a radio group the arrows move along.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `label` * | `string` | What the choice is of: the group's name to a screen reader. |
| `options` * | `ChipOption<Value>[]` | `[{ value, label, lead }]`; lead goes before the words (a swatch). |
| `value` | `Value` | The value chosen. |
| `defaultValue` | `Value` | The one chosen to begin with, for a row that holds its own state; the first when left out. |
| `onChange` | `(value: Value) => void` | Told each new value. |

</div>

#### `ChipOption<Value>`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `value` * | `Value` | Its value. |
| `label` * | `string` | Its words. |
| `lead` | `ReactNode` | What goes before its words: a swatch. |

</div>

### `<RemovableChip>`

A filter in force, with its own way out.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` * | `ReactNode` |  | The value: "Kind: Movies". |
| `onRemove` * | `() => void` |  | Its × was pressed. |
| `removeLabel` | `string` | `'Remove'` | What the × says it does, for a screen reader. |

</div>

### `<ChipSet>`

Chips in a row that wraps.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

Pressable chips are `<button>`s; a toggle says `aria-pressed`; a choice is a radiogroup of `role="radio"` chips that the arrows move along (one in the tab order); the × of a removable chip has its own `aria-label`.

**States:** hover (button), `aria-pressed` (toggle), focus-visible.
