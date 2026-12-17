---
title: Drawer
description: "Slides a panel in from an edge over the page, for something that needs room but not a page of its own."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Drawer

Slides a panel in from an edge over the page, for something that needs room but not a page of its own.

[See it live](https://finui.finstats.no/#/drawer){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/drawer.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';

export function FilmDetails() {
  const [open, setOpen] = useState(false);
  const [kept, setKept] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Big Buck Bunny</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Big Buck Bunny"
        foot={<Button variant="primary" onClick={() => setKept(!kept)}>{kept ? 'On your list' : 'Add to your list'}</Button>}
      >
        <p>2008, 10 minutes. Seen by 5 people, last on Friday.</p>
      </Drawer>
    </>
  );
}
```

## Import

```tsx
import { Drawer, DrawerPanel } from '@/components/ui/drawer';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Button](button.md) and [Modal](modal.md).

## When to use it

The details of a row without leaving the list, a filter of many parts, a menu on a phone (from the left or the bottom). `foot` holds its actions, in sight while the body scrolls.

**Not for:** A question that needs an answer before anything else ([modal](modal.md)). Something people come back to (a page with an address).

**Comes as:** from the right, from the left, from the bottom, with actions at its foot.

## More examples

### From another side

`side="left"` for a menu, `side="bottom"` for something on a phone.

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChoiceGroup } from '@/components/ui/choice';
import { Drawer } from '@/components/ui/drawer';

const KINDS = [{ value: 'films', label: 'Films' }, { value: 'shows', label: 'Shows' }];

export function FiltersDrawer() {
  const [open, setOpen] = useState(false);
  const [kinds, setKinds] = useState(['films']);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Filters ({kinds.length})</Button>
      <Drawer
        side="left"
        title="Filters"
        open={open}
        onClose={() => setOpen(false)}
        foot={<Button variant="ghost" onClick={() => setKinds([])}>Clear them</Button>}
      >
        <ChoiceGroup label="Kind" kind="checkbox" options={KINDS} value={kinds} onChange={setKinds} />
      </Drawer>
    </>
  );
}
```

## Props

One marked * has to be given.

### `<Drawer>`

A panel that slides in from an edge over the page: the modal's dialog, held to a side.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'right' | 'left' | 'bottom'` | `'right'` | The edge it slides in from. |
| `foot` | `ReactNode` |  | Its actions, in sight at the bottom while the body scrolls. |
| `title` * | `ReactNode` |  | Its heading, or with `bare` its name for a screen reader, which is text. |
| `children` | `ReactNode` |  | What is in it. |
| `initialFocus` | `RefObject<HTMLElement | null>` |  | What gets the focus as it opens, instead of the ×. |
| `open` * | `boolean` |  | Is it there. |
| `onClose` * | `() => void` |  | Its ×, Esc or a press outside asks it to close. |

</div>

### `<DrawerPanel>`

The panel as it looks open, held in a page.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` * | `string` |  | Its heading. |
| `side` | `'right' | 'left' | 'bottom'` | `'right'` | The edge it would be at. |
| `foot` | `ReactNode` |  | Its actions. The panel as it looks open, held in a page. |
| `children` | `ReactNode` |  | What is in it. |

</div>

## Keyboard and accessibility

The modal’s dialog: `aria-modal`, named by its title, Tab kept inside, Esc closes it and gives the focus back to what opened it.

**States:** open, closing.
