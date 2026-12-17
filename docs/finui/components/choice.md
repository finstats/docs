---
title: Choice
description: "Asks for one thing on or off, several of a list, or one of a list, each with its words beside it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Choice

Asks for one thing on or off, several of a list, or one of a list, each with its words beside it.

[See it live](https://finui.finstats.no/#/choice){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/choice.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Checkbox, ChoiceGroup } from '@/components/ui/choice';

const KINDS = [
  { value: 'films', label: 'Films' },
  { value: 'shows', label: 'Shows', help: 'Every episode' },
  { value: 'music', label: 'Music', help: 'Albums and tracks' },
];
const ALL = KINDS.map((kind) => kind.value);

export function WhatToCount() {
  const [counted, setCounted] = useState(['films', 'shows']);
  const all = counted.length === ALL.length;

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Checkbox
        label="Count everything"
        checked={all}
        mixed={!all && counted.length > 0}
        onChange={(checked) => setCounted(checked ? ALL : [])}
      />
      <ChoiceGroup label="What to count" kind="checkbox" options={KINDS} value={counted} onChange={setCounted} />
    </div>
  );
}
```

## Import

```tsx
import { Checkbox, ChoiceGroup } from '@/components/ui/choice';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Checkbox for one thing that is on or off and is saved with a form (a switch, [toggle](toggle.md), acts at once). `ChoiceGroup` for several of a short list, or one of it, every option in sight.

**Not for:** One of many ([combobox](combobox.md) or [picker](picker.md)). One of two or three that change a view at once ([segmented](segmented.md)). A radio group of one.

**Comes as:** a checkbox, with a line of help, mixed (some of it on), several of a list, one of a list, side by side, one unavailable.

## More examples

### One of a list

```tsx
import { useState } from 'react';
import { ChoiceGroup } from '@/components/ui/choice';

const AUDIENCES = [
  { value: 'me', label: 'Only you' },
  { value: 'household', label: 'Everyone on this server' },
  { value: 'link', label: 'Anyone with the link', help: 'Totals only, a day late.' },
];

export function WhoSeesIt() {
  const [who, setWho] = useState('me');

  return <ChoiceGroup label="Who sees your profile" kind="radio" options={AUDIENCES} value={who} onChange={setWho} />;
}
```

## Props

One marked * has to be given.

### `<Checkbox>`

One thing on or off, saved with a form. A switch that acts at once is a Toggle.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `ReactNode` |  | Its words. |
| `help` | `ReactNode` |  | A quieter line under them. |
| `checked` | `boolean` |  | Ticked or not. |
| `defaultChecked` | `boolean` | `false` | Starts ticked, for a checkbox that holds its own state. |
| `mixed` | `boolean` |  | Some of what it stands for is on: a "select all". |
| `onChange` | `(checked: boolean) => void` |  | Told each new value. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<ChoiceGroup>`

Every option of a short list in sight, under the words that name them.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `kind` | `'radio' | 'checkbox'` | (value: one of them) | `'checkbox'` (value: an array). |
| `value` | `string | null | string[]` | The one chosen: any text, so a plain string from your state will do. |
| `defaultValue` | `string | null | string[]` | What is chosen to begin with. |
| `onChange` | `(value: Value) => void | (value: Value[]) => void` | Told each new value. |
| `label` * | `string` | The words that name the group. |
| `options` * | `ChoiceOption<Value>[]` | `[{ value, label, help, disabled }]`. |
| `inline` | `boolean` | Side by side, rather than under each other. |
| `name` | `string` | The inputs' name; give two groups with the same label a name each. |

</div>

#### `ChoiceOption<Value>`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `value` * | `Value` | Its value. |
| `label` * | `ReactNode` | Its words. |
| `help` | `ReactNode` |  |
| `disabled` | `boolean` | Shown, and cannot be used. |

</div>

## Keyboard and accessibility

Native checkboxes and radio buttons inside their `<label>`: arrows move through a radio group, Space ticks, and the help is `aria-describedby`. A group is a `<fieldset>` named by its `<legend>`.

**States:** checked, mixed, disabled, focus-visible (a ring round the box).
