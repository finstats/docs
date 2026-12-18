---
title: Sheet
description: "Slides a panel up from the bottom of a phone, where the thumb can drag it away again."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Sheet

Slides a panel up from the bottom of a phone, where the thumb can drag it away again.

[See it live](https://finui.finstats.no/#/sheet){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/sheet.tsx){ .md-button }

```tsx
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';

const SEASONS = Array.from({ length: 12 }, (_, i) => `Season ${i + 1}`);

export function SeasonChooser() {
  const [open, setOpen] = useState(false);
  const [season, setSeason] = useState('Season 8');
  const chosen = useRef<HTMLDivElement>(null);

  const choose = (name: string) => {
    setSeason(name);
    setOpen(false);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>{season}</Button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Seasons" start={chosen}>
        {SEASONS.map((name) => (
          <div key={name} ref={name === season ? chosen : undefined}>
            <Button block variant={name === season ? 'primary' : 'ghost'} onClick={() => choose(name)}>{name}</Button>
          </div>
        ))}
      </Sheet>
    </>
  );
}
```

## Import

```tsx
import { Sheet, useSheetDrag, SheetHandle } from '@/components/ui/sheet';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Button](button.md).

## When to use it

A list to choose from or a few details on a phone, over the page they belong to. `start` names the row to have in view when it opens. useSheetDrag and `SheetHandle` alone for a sheet an app draws itself.

**Not for:** A panel from a side, or one with actions at its foot ([drawer](drawer.md)). A question that needs an answer before anything else ([modal](modal.md)).

**Comes as:** a phone: a handle to drag, a wider window: a head with the title and a ×, at most 560 px wide.

## Props

One marked * has to be given.

### `<Sheet>`

A panel that slides up from the bottom of a phone, with a handle to drag it away by. On a wider window the same sheet has a head, with its title and a ×.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `open` * | `boolean` | Is it there. |
| `onClose` * | `() => void` | Its handle, its ×, Esc or a press outside asks it to close. |
| `into` | `HTMLElement | null` | A positioned element to open in instead of the page (a phone's frame): a phone whatever the window's width, hearing only the keys pressed inside it. Null while there is none yet. One drawn open in a frame stands there at once and leaves the focus where it is. |
| `title` * | `string` | Its name, and its heading on a wider window. |
| `children` | `ReactNode` | What is in it. |
| `start` | `RefObject<HTMLElement | null>` | The row to have in the middle when it opens. |
| `className` | `string` | On the panel. |

</div>

### `useSheetDrag()`

Drags a sheet by its handle: spread `handle` on a `<SheetHandle>`, and give the sheet `className` and `style`. Every sheet is dragged by the same rules (sheet.plan.ts), an app's own as well.

```ts
useSheetDrag(sheet: RefObject<HTMLElement | null>, options: SheetDragOptions): { className, style, handle }
```

#### `SheetDragOptions`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `onTap` * | `() => void` | Pressed, or Enter or Space on the handle. |
| `onDown` * | `() => void` | Let go to leave: a flick down, or a drag past half the sheet's height. |
| `onUp` | `() => void` | Dragged up, for a sheet that can grow. Without it the sheet gives a little and goes back. |

</div>

### `<SheetHandle>`

The bar a sheet is dragged by.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

`role="dialog"` `aria-modal="true"`, named by its title; Tab stays inside; Esc closes only the top one and stops there; the focus goes to the panel, and back to what opened it, without scrolling anything. The handle is a button, so Enter and Space close it too.

**States:** is-open, is-dragging: it follows the finger, without a transition, closing (slides away, already gone for the pointer).
