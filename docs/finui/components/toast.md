---
title: Toast
description: "Says briefly at the edge of the window that something happened, with at most one thing to do about it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Toast

Says briefly at the edge of the window that something happened, with at most one thing to do about it.

[See it live](https://finui.finstats.no/#/toast){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/toast.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast, Toaster } from '@/components/ui/toast';

export function RemoveWithUndo() {
  const [listed, setListed] = useState(true);

  const remove = () => {
    setListed(false);
    toast({ text: 'Sintel is off your list.', tone: 'good', action: 'Undo', onAction: () => setListed(true) });
  };

  return (
    <>
      <Button disabled={!listed} onClick={remove}>{listed ? 'Remove Sintel' : 'Removed'}</Button>
      {/* Once in an app, wherever its frame is. */}
      <Toaster />
    </>
  );
}
```

## Import

```tsx
import { toast, Toaster, ToastCard } from '@/components/ui/toast';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Button](button.md).

## When to use it

The outcome of something done: saved, copied, removed (with Undo), a backup written. An app draws one `<Toaster />`, and `toast()` is called from anywhere. It stays as long as it takes to read, longer with an action, and waits while it is pointed at or focused; sticky ones wait to be closed.

**Not for:** Anything that must be read or answered (a callout on the page, a modal). An error about a field (under the field). More than one sentence.

**Comes as:** info, good, warning, critical, with an action (Undo), sticky.

## More examples

### In each tone

`toast()` is a plain function: call it from an event, a request's answer, anywhere. The app draws one `<Toaster />`.

```tsx
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

export function SayIt() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button onClick={() => toast({ text: 'The library is being read.' })}>Info</Button>
      <Button onClick={() => toast({ text: 'The backup was written.', tone: 'good' })}>Good</Button>
      <Button onClick={() => toast({ text: 'The disk is nearly full.', tone: 'warning' })}>Warning</Button>
      <Button onClick={() => toast({ text: 'The backup could not be written.', tone: 'critical' })}>Critical</Button>
    </div>
  );
}
```

### Until it is done

A `sticky` toast waits to be closed, and `toast()` answers the function that closes it.

```tsx
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

/** Stands in for a request to your server. */
const readLibrary = () => new Promise((done) => setTimeout(done, 3000));

async function readAgain() {
  const dismiss = toast({ text: 'Reading the library…', sticky: true });
  await readLibrary();
  dismiss();
  toast({ text: '12 new titles.', tone: 'good' });
}

export function ReadLibraryButton() {
  return <Button onClick={readAgain}>Read the library</Button>;
}
```

## Props

One marked * has to be given.

### `toast()`

Say something at the edge of the window, from anywhere. Answers what takes it away again. Drawn by the app's `<Toaster />`.

```ts
toast(options: ToastOptions): () => void
```

#### `ToastOptions`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `text` * | `string` | What happened, in a sentence short enough to read in passing. |
| `tone` | `'info' | 'good' | 'warning' | 'critical'` | It picks the icon and the colour; critical is also announced at once. |
| `action` | `string | null` | The one thing to do about it, in a word: Undo. Doing it takes the toast away. |
| `onAction` | `() => void` | Called when the action is pressed. |
| `sticky` | `boolean` | It waits to be closed. |

</div>

### `<Toaster>`

Where toasts are drawn: an app has one, anywhere in it. A few are shown at once, the newest first.

### `<ToastCard>`

One toast as it looks, in the stack or held in a page.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `text` * | `ReactNode` |  | One toast, held in a page. |
| `tone` | `'info' | 'good' | 'warning' | 'critical'` | `'info'` | One toast, held in a page. |
| `action` | `string | null` |  | One toast, held in a page. |
| `onAction` | `() => void` |  | One toast, held in a page. |
| `onClose` | `() => void` |  | One toast, held in a page. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

The stack is an `aria-live="polite"` region; a critical toast is `role="alert"`. Each has a Dismiss button; the action is a real button.

**States:** shown, paused (pointed at or focused), dismissed.
