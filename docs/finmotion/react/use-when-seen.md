---
title: "useWhenSeen()"
description: "Runs an entrance once, when the element first comes into view, so it is not spent far down a page where nobody saw it."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `useWhenSeen()`

Runs an entrance once, when the element first comes into view, so it is not spent far down a page where nobody saw it.

[See it move](https://finmotion.finstats.no/#/part/use-when-seen){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/hooks.ts){ .md-button }

```tsx
import { useWhenSeen } from '@/components/motion/hooks';
import { pen } from '@/components/motion/motion';

/** A signature that is written the first time it is scrolled to. */
export function Signature() {
  const line = useWhenSeen<SVGPathElement>((path) => {
    pen(path, 'glide');
  });

  return (
    <svg viewBox="0 0 220 80" width={220} role="img" aria-label="A signature">
      <path
        ref={line}
        d="M8 56c18-34 36-44 40-30S20 70 30 60s24-40 26-34-12 34 0 32 24-46 26-50-18 52-4 48 26-32 34-22-6 24 6 22 30-14 60-22"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </svg>
  );
}
```

## Import

```tsx
import { useWhenSeen } from '@/components/motion/hooks';
```

**When:** the first time it is seen. It moves on [glide](../springs.md).

## What it takes

```ts
useWhenSeen<E extends Element>(enter: (el: E) => Stop | void): RefObject<E | null>
```

Runs `enter(element)` once, the first time the element the ref is on comes into view, and never when nothing should move. What is in view already enters before it is painted. A function it answers is called when the component goes.
