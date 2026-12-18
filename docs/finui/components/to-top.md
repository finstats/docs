---
title: To top
description: "Takes a long page back to its top from wherever it has been scrolled to."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# To top

Takes a long page back to its top from wherever it has been scrolled to.

[See it live](https://finui.finstats.no/#/to-top){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/to-top.tsx){ .md-button }

```tsx
import { useRef } from 'react';
import { ToTop } from '@/components/ui/to-top';

const STATUS_BAR = { bottom: 26 };

export function LongPage() {
  const page = useRef<HTMLElement>(null);

  return (
    <>
      <main ref={page} tabIndex={-1}>
        {Array.from({ length: 60 }, (_, i) => <p key={i}>Episode {i + 1}</p>)}
      </main>
      <ToTop kept={[STATUS_BAR]} onTop={() => page.current?.focus({ preventScroll: true })} />
    </>
  );
}
```

## Import

```tsx
import { ToTop } from '@/components/ui/to-top';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Once, in the frame of an app whose pages run long. Tell it what keeps the bottom-right corner (the menus’ cornerOf, a status bar), and it rests clear of them.

**Not for:** Short pages: it never shows. More than one on a screen. Inside something that scrolls on its own: it follows the window.

**Comes as:** clear of a dock, a tab bar, a thumb arc’s button, a status bar or a menu on the right.

## Props

### `<ToTop>`

A round button in the bottom-right corner that takes a long page back to its top. It shows once the page has scrolled away from there. Fixed to the window, so an app puts one in its frame and keeps it.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | `'Scroll to top'` | Its words. |
| `after` | `number` | `400` | How far down the page must be before it shows, in px. |
| `kept` | `(Corner | null | undefined)[]` |  | What keeps a part of the bottom-right corner, so it rests clear of it: the menus' `cornerOf()`, a status bar's height. |
| `onTop` | `() => void` |  | The page has been sent up: where the focus should go, say. |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

#### `Corner`

How far up from the bottom and in from the right something reaches, in px. A missing side is none.

<div class="fs-stack fs-props" markdown>

| Field | Type |
| --- | --- |
| `bottom` | `number` |
| `right` | `number` |

</div>

### Besides

- `rest(kept, gap) in to-top.plan.ts`: Where it rests, in px from the bottom and the right: gap (16) beyond the most anything keeps

## Keyboard and accessibility

A button named by its label (`aria-label` and a tooltip). Hidden, it is out of the tab order and out of the accessibility tree.

**States:** hidden near the top, shown once scrolled past after, a jump rather than a glide with reduced motion or Motion: Off.
