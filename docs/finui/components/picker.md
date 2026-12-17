---
title: Picker
description: "Picks one option out of a short list, each shown as what it looks like, and lets each be seen before it is kept."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Picker

Picks one option out of a short list, each shown as what it looks like, and lets each be seen before it is kept.

[See it live](https://finui.finstats.no/#/picker){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/picker.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Picker } from '@/components/ui/picker';
import { Swatch } from '@/components/ui/swatch';

const ACCENTS = [
  { name: 'Sea', colour: 'var(--series-1)' },
  { name: 'Moss', colour: 'var(--series-2)' },
  { name: 'Ember', colour: 'var(--series-4)' },
];

export function AccentPicker() {
  const [kept, setKept] = useState(0);
  const [seen, setSeen] = useState(0);

  return (
    <div style={{ width: 'min(100%, 260px)' }}>
      <Picker
        label="Accent"
        options={ACCENTS.map(({ name, colour }) => ({ label: name, mark: <Swatch colours={[colour]} /> }))}
        value={kept}
        onChange={(index) => {
          setKept(index);
          setSeen(index);
        }}
        onPreview={setSeen}
      />
      <h3 style={{ color: ACCENTS[seen]?.colour }}>Big Buck Bunny</h3>
    </div>
  );
}
```

## Import

```tsx
import { Picker } from '@/components/ui/picker';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Choosing a look: a palette, a radius, a font, a style. `onPreview` shows an option while it is pointed at or arrowed to; leaving the list without choosing puts the old one back.

**Not for:** A long list to search ([combobox](combobox.md)), or plain words with nothing to show ([segmented](segmented.md), or a native select).

**Comes as:** with swatches, with a line under each name, with a lock, Custom (none of them).

## Props

One marked * has to be given.

### `<Picker>`

One option out of a short list, each shown as what it looks like, and each seen before it is kept.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | What is picked: "Style". |
| `options` * | `PickerOption[]` |  | `[{ key, label, blurb, mark }]`; mark shows what choosing it looks like (a `<Swatch>`). |
| `value` | `number` |  | The index of the option chosen; -1 for none of them. |
| `defaultValue` | `number` | `0` | The option chosen to begin with, for a picker that holds its own state. |
| `onChange` | `(index: number) => void` |  | Told each new value. |
| `onPreview` | `(index: number) => void` |  | An option is being looked at; closing without choosing gives the index of the one that was there. |
| `lock` | `PickerLock` |  | A button beside it that holds the choice where it is. |
| `custom` | `string` | `'Custom'` | What the button says when none of the options is chosen. |

</div>

#### `PickerOption`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` | `string` | What tells it from the others. |
| `label` * | `string` | Its words. |
| `blurb` | `string` | A line under its name in the list. |
| `mark` | `ReactNode` | What choosing it looks like: a `<Swatch>`. |

</div>

#### `PickerLock`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `on` * | `boolean` |  |
| `onToggle` * | `(on: boolean) => void` |  |
| `label` | `string` | What it does, for a screen reader: "Lock the style". |
| `title` | `string` | Its heading. |

</div>

## Keyboard and accessibility

A button with `aria-haspopup="listbox"` opens a listbox; `aria-activedescendant` follows the arrows, Home and End; Enter or Space keeps one, Esc puts the old one back and returns the focus. The lock is a toggle button with `aria-pressed`.

**States:** open (upwards when there is no room below), an option active, locked.
