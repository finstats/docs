---
title: Spinner
description: "Shows that something is happening and will finish soon."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Spinner

Shows that something is happening and will finish soon.

[See it live](https://finui.finstats.no/#/spinner){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/spinner.tsx){ .md-button }

```tsx
import { useEffect, useState } from 'react';
import { Spinner } from '@/components/ui/spinner';

export function LookingForServer() {
  const [found, setFound] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFound(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (found) return <p role="status">Found it at 192.168.1.10</p>;
  return <p role="status"><Spinner /> Looking for your server…</p>;
}
```

## Import

```tsx
import { Spinner } from '@/components/ui/spinner';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Inside a busy button (`<Button busy>` puts it there) or where a whole view is starting. It takes the colour of the text around it.

**Not for:** Where the shape of what is coming is known ([skeleton](skeleton.md)). Anything that takes longer than a few seconds without saying how far along it is.

**Comes as:** 14 px (default), any size.

## Props

### `<Spinner>`

A small turning ring for something that will take a moment. What is busy says so in words beside it.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `number` | `14` | Its width and height, in px. |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

## Keyboard and accessibility

`aria-hidden`: what is busy says so in words beside it ("Saving…").

**States:** turns slower with reduced motion.
