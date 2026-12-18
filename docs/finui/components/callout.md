---
title: Callout
description: "Says something on the page that stays until it is dealt with, in words, with what to do about it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Callout

Says something on the page that stays until it is dealt with, in words, with what to do about it.

[See it live](https://finui.finstats.no/#/callout){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/callout.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';

export function ImportFinished() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <Callout
      tone="good"
      title="The import finished"
      action={<Button size="sm" href="#/history">See them</Button>}
      onDismiss={() => setOpen(false)}
    >
      1,284 plays were added, none of them twice.
    </Callout>
  );
}
```

## Import

```tsx
import { Callout } from '@/components/ui/callout';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Button](button.md).

## When to use it

An update is available, a connection stopped answering, an import finished with warnings, a feature needs a setting. One per page section, at its top.

**Not for:** A passing outcome ([toast](toast.md)). An error about one field (under the field). Decoration: a callout that says nothing to do or know.

**Comes as:** info, good, warning, critical, with a title, with an action, dismissible.

## Props

### `<Callout>`

A note on the page that stays until it is dealt with.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tone` | `keyof typeof TONE_ICON` | `'info'` | What kind of thing it says: it picks the colour and the icon. |
| `title` | `ReactNode` |  | What happened. |
| `action` | `ReactNode` |  | What to do about it: a button or a link beside the words. |
| `onDismiss` | `() => void` |  | Adds a way to put it away. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

A warning or a critical callout is `role="alert"`, read out when it appears; the rest are `role="note"`. Its tone is said in words, never by colour alone.
