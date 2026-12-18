---
title: Modal
description: "Asks for one thing, or shows one thing closer, above the page."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Modal

Asks for one thing, or shows one thing closer, above the page.

[See it live](https://finui.finstats.no/#/modal){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/modal.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';

export function DeleteBackupDialog() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const close = () => setOpen(false);

  const remove = () => {
    setDeleted(true);
    close();
  };

  return (
    <>
      <Button variant="danger" disabled={deleted} onClick={() => setOpen(true)}>
        {deleted ? 'Deleted' : 'Delete the backup'}
      </Button>
      <Modal open={open} onClose={close} title="Delete this backup?">
        <p>The backup of 2 May is removed from the disk. This cannot be undone.</p>
        <Button variant="danger" onClick={remove}>Delete it</Button>
        <Button variant="ghost" onClick={close}>Keep it</Button>
      </Modal>
    </>
  );
}
```

## Import

```tsx
import { Modal } from '@/components/ui/modal';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Button](button.md).

## When to use it

A short form (a note, a choice) or a closer look (a play’s details). `wide` for a closer look. `bare` when the content draws its own heading. Keep it drawn and change open, so it fades out with what it said.

**Not for:** A modal for something a page could hold. A modal that opens another one without need. Hiding an error in one.

**Comes as:** plain, wide, bare.

## More examples

### With a form

Enter in the field sends it, the field has the focus as the dialog opens, and Esc or a press outside gives up.

```tsx
import { useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';

export function RenameList() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Friday evening');
  const [draft, setDraft] = useState(name);
  const field = useRef<HTMLInputElement>(null);

  function edit() {
    setDraft(name);
    setOpen(true);
  }

  function save(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setName(draft.trim());
    setOpen(false);
  }

  return (
    <>
      <Button onClick={edit}>Rename “{name}”</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Rename the list" initialFocus={field}>
        <form onSubmit={save} style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
          <FormField
            id="list-name"
            label="Name"
            ref={field}
            error={draft.trim() ? '' : 'It needs a name.'}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button type="submit" variant="primary">Save</Button>
        </form>
      </Modal>
    </>
  );
}
```

## Props

One marked * has to be given.

### `<Modal>`

A dialog over the page for one task: confirm, edit, look closer. The focus stays inside it and goes back to what opened it. Keep it drawn and change `open`, so it can fade out with what it said.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `open` * | `boolean` | Is it there. |
| `onClose` * | `() => void` | Its ×, Esc or a press outside asks it to close. |
| `title` * | `ReactNode` | Its heading, or with `bare` its name for a screen reader, which is text. |
| `children` | `ReactNode` | What is in it. |
| `wide` | `boolean` | Room for a closer look. |
| `bare` | `boolean` | Without a heading, a × or padding: the content draws its own. |
| `initialFocus` | `RefObject<HTMLElement | null>` | What gets the focus as it opens, instead of the ×. |
| `className` | `string` | On the dialog. |

</div>

## Keyboard and accessibility

`role="dialog"` `aria-modal="true"`, named by its title; Tab stays inside; Esc closes only the top one and stops there; focus returns to what opened it.

**States:** open, closing (fades, already gone for the pointer), stacked.
