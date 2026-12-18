---
title: Jump bar
description: "Says where a long page is, and jumps to any other part of it, where a list beside the page does not fit."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Jump bar

Says where a long page is, and jumps to any other part of it, where a list beside the page does not fit.

[See it live](https://finui.finstats.no/#/jump-bar){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/jump-bar.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { JumpBar } from '@/components/ui/jump-bar';

const CHAPTERS = [
  { title: 'Part one', items: [{ key: '1', label: 'Launch', note: '12 min' }, { key: '2', label: 'The long dark', note: '18 min' }] },
  { title: 'Part two', items: [{ key: '3', label: 'A signal', note: '9 min' }, { key: '4', label: 'Home', note: '21 min' }] },
];

export function ChapterBar() {
  const [chapter, setChapter] = useState('2');

  const goTo = (key: string) => {
    setChapter(key);
    document.getElementById(`chapter-${key}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return <JumpBar label="Chapters" groups={CHAPTERS} value={chapter} onChange={goTo} newer="Previous chapter" older="Next chapter" />;
}
```

## Import

```tsx
import { JumpBar } from '@/components/ui/jump-bar';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Sheet](sheet.md).

## When to use it

Over a page of many parts in one order (versions, chapters, seasons), below the width where a list of them fits beside it. Change value as the page is scrolled, and go there when onChange asks.

**Not for:** Parts of a few words that fit a row ([tabs](tabs.md), [segmented](segmented.md)). Pages that are not one after another (a menu).

**Comes as:** in groups, each with a title, one group, without a title, a mark on one of them.

## Props

One marked * has to be given.

### `<JumpBar>`

Where a long page is, in one bar: the part it is at between an arrow to the one before and one to the next, and, pressed, every part in a sheet. Where the bar sits, what it sticks to and how the page gets there are the app's.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | What its parts are: "Versions". |
| `groups` * | `JumpGroup[]` |  | The parts, in the page's order. |
| `value` | `string` |  | The key of the part the page is at; without it the bar keeps it itself, from `defaultValue` on. |
| `defaultValue` | `string` |  |  |
| `onChange` | `(key: string) => void` |  | An arrow or a row was pressed: go there. |
| `newer` | `string` | `'Previous'` | The arrows' names: to the part before, and to the one after. |
| `older` | `string` | `'Next'` | The name of the arrow to the part after. |
| `defaultOpen` | `boolean` | `false` | Its list is open from the start. |
| `className` | `string` |  | On the bar. |
| `into` | `HTMLElement | null` |  | A positioned element to open in instead of the page (a phone's frame): a phone whatever the window's width, hearing only the keys pressed inside it. Null while there is none yet. One drawn open in a frame stands there at once and leaves the focus where it is. |

</div>

#### `JumpGroup`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `title` | `ReactNode` | Its heading. |
| `items` * | `JumpItem[]` |  |

</div>

#### `JumpItem`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | What tells it from the others. |
| `label` * | `string` | Its words. |
| `note` | `ReactNode` | Said beside it: a date, a length. |
| `mark` | `ReactNode` | A word that sets it apart in the list: "Running now". |

</div>

## Keyboard and accessibility

Three buttons: each arrow is named by newer and older, the middle one by label and where it is, with `aria-haspopup="dialog"`. The list is the sheet’s dialog: Tab stays inside, Esc closes it, and the focus goes back to the bar.

**States:** at an end: that arrow is disabled, the list open, the part it is at marked (is-at, `aria-current`) and in view.
