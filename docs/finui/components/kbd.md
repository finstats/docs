---
title: Kbd
description: "Writes a keyboard shortcut as the keys to press."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Kbd

Writes a keyboard shortcut as the keys to press.

[See it live](https://finui.finstats.no/#/kbd){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/kbd.tsx){ .md-button }

```tsx
import { useEffect, useState } from 'react';
import { Kbd } from '@/components/ui/kbd';

export function PressToSearch() {
  const [presses, setPresses] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.shiftKey && event.key === 'S') setPresses((before) => before + 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return <p><Kbd shortcut="Shift+S" /> {presses ? `pressed ${presses} times` : 'opens search'}</p>;
}
```

## Import

```tsx
import { Kbd } from '@/components/ui/kbd';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Beside what a shortcut does: in a menu item’s hint, in a tooltip, in help. A Mac’s modifier keys are written as its keyboard prints them.

**Not for:** A shortcut that only works in one browser. Saying a key that does nothing on the page.

**Comes as:** one key, a combination, on a Mac.

## Props

One marked * has to be given.

### `<Kbd>`

A keyboard shortcut written as keys, each in its own cap. On a Mac the modifiers are written as its keyboard prints them.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `shortcut` * | `string | string[]` |  | "Ctrl+K", or the keys one by one. |
| `mac` | `boolean` | `onMac()` | Written a Mac's way; by default as the browser's own computer does. |

</div>

## Keyboard and accessibility

Each key is a `<kbd>`, read as the key’s name.
