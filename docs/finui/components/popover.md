---
title: Popover
description: "Opens a small box beside what was pressed: more about it, a short form, a few choices."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Popover

Opens a small box beside what was pressed: more about it, a short form, a few choices.

[See it live](https://finui.finstats.no/#/popover){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/popover.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';

const ORDERS = ['Newest first', 'Most played', 'By name'];

export function SortPopover() {
  const [order, setOrder] = useState(ORDERS[0]);

  return (
    <Popover trigger={<Button size="sm">{order}</Button>} label="Sort the list" align="end">
      {(close) => ORDERS.map((name) => (
        <Button
          key={name}
          block
          variant="ghost"
          onClick={() => {
            setOrder(name);
            close();
          }}
        >
          {name}
        </Button>
      ))}
    </Popover>
  );
}
```

## Import

```tsx
import { Popover, PopoverCard } from '@/components/ui/popover';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Something to read or set that belongs to one control and would crowd the page: who is in a group, a quick filter, a note. `side` and align say where; it moves to the side with room.

**Not for:** A menu of actions ([dropdown-menu](dropdown-menu.md)). Anything that needs the whole attention ([modal](modal.md)). A label for an icon (a tooltip, title).

**Comes as:** below, above, beside, lined up with the start, the middle or the end, with a title, with an arrow.

## More examples

### With a short form

What is in it may be a function, which is given the one that closes it.

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/field';
import { Popover } from '@/components/ui/popover';

export function GoalPopover() {
  const [hours, setHours] = useState('10');

  return (
    <Popover label="Weekly goal" trigger={<Button>Goal: {hours || 0} h</Button>}>
      {(close) => (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <FormField
            id="goal"
            label="Hours a week"
            inputMode="numeric"
            value={hours}
            onChange={(event) => setHours(event.target.value.replace(/\D/g, ''))}
          />
        </form>
      )}
    </Popover>
  );
}
```

## Props

One marked * has to be given.

### `<Popover>`

A small box beside what opened it: more about a thing, a short form, a few choices. It closes on Esc, a press elsewhere or its button again.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `trigger` * | `ReactElement<TriggerProps>` | The button it hangs from: a `<Button>`, or anything that passes its props on to a button. |
| `label` * | `string` | Its name for a screen reader. |
| `side` | `'bottom' | 'top' | 'right' | 'left'` | Where it opens. It moves to the other side when there is no room on this one. |
| `align` | `'start' | 'center' | 'end'` | Which edge of the trigger it lines up with. |
| `children` * | `ReactNode | ((close: () => void) => ReactNode)` | What is in it; a function gets what closes it. |

</div>

#### `TriggerProps`

What a popover needs to give the button it hangs from.

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `ref` | `Ref<HTMLButtonElement>` | The element it draws. |
| `onClick` | `() => void` |  |
| `aria-haspopup` | `'dialog'` |  |
| `aria-expanded` | `boolean` |  |
| `aria-controls` | `string` |  |

</div>

### `<PopoverCard>`

The box as it looks open, held in place in a page.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'bottom' | 'top' | 'right' | 'left'` | `'bottom'` | The side it would be on. |
| `title` | `string | null` |  | A line above. |
| `arrow` | `boolean` | `true` | An arrow on the side it points from. |
| `children` | `ReactNode` |  | What is in it. |

</div>

## Keyboard and accessibility

The button says `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`; the box is `role="dialog"` named by its label; the focus goes into it, Esc closes it and gives the focus back.

**States:** open, closed.
