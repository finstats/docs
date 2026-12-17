---
title: Tag input
description: "Takes a short list of words in one field, each a tag with its own way out."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Tag input

Takes a short list of words in one field, each a tag with its own way out.

[See it live](https://finui.finstats.no/#/tag-input){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/tag-input.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { TagInput } from '@/components/ui/tag-input';

export function GenreFilter() {
  const [genres, setGenres] = useState(['Drama', 'Animation']);

  return (
    <div>
      <TagInput label="Genres" placeholder="Add a genre…" max={5} value={genres} onChange={setGenres} />
      <p>{genres.length ? `Only ${genres.join(', ')}` : 'Every genre'}</p>
    </div>
  );
}
```

## Import

```tsx
import { TagInput } from '@/components/ui/tag-input';
```

It comes with the rest of [FinUI](../using.md), and is built with [Chip](chip.md).

## When to use it

Genres to filter by, addresses that count as home, words to look for. Enter or a comma makes a tag; a pasted list makes several; `max` stops it.

**Not for:** Choosing from a fixed list ([combobox](combobox.md), several). Long text (a textarea).

**Comes as:** empty, with tags, at most a number of them.

## Props

One marked * has to be given.

### `<TagInput>`

A short list of words in one field: Enter or a comma makes a tag, a pasted list several, and Backspace takes the last back.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | Names the field. |
| `value` | `string[]` |  | The tags. |
| `defaultValue` | `string[]` | `[]` | The tags to begin with, for an input that holds its own state. |
| `onChange` | `(tags: string[]) => void` |  | Told each new value. |
| `placeholder` | `string` | `'Add…'` | In the empty field. |
| `max` | `number` |  | Stops it at that many, and says how many there are. |

</div>

## Keyboard and accessibility

One text input named by its label; each tag is a removable chip whose × says which tag it removes; the count is announced.

**States:** typing, full (the field steps aside).
