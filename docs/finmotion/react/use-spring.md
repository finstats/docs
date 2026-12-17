---
title: "useSpring()"
description: "A spring as it stands on the page, its time and its curve, for what is timed outside CSS."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `useSpring()`

A spring as it stands on the page, its time and its curve, for what is timed outside CSS.

[See it move](https://finmotion.finstats.no/#/part/use-spring){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/hooks.ts){ .md-button }

```tsx
import { useState } from 'react';
import { useSpring } from '@/components/motion/hooks';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';

// For what is timed outside CSS: it follows FinUI's Motion choice, and is 0 under reduced motion.
// In a stylesheet, the same spring is var(--spring-snap).
export function SlidingChip() {
  const [isRight, setRight] = useState(false);
  const { duration, easing } = useSpring('snap');

  return (
    <div style={{ display: 'grid', gap: 14, width: 240 }}>
      <div style={{ translate: isRight ? '160px' : '0', transition: `translate ${duration}ms ${easing}` }}>
        <Chip mono>{duration} ms</Chip>
      </div>
      <div><Button onClick={() => setRight(!isRight)}>Slide</Button></div>
    </div>
  );
}
```

## Import

```tsx
import { useSpring } from '@/components/motion/hooks';
```

**When:** with whatever it times. It moves on [snap](../springs.md).

## What it takes

```ts
useSpring(name: SpringName = 'settle', { leaving = false } = {}): Timing
```

A spring as it stands on the page, `{ duration, easing }`, for what is timed outside CSS: drawn again when the Motion choice or the device's reduced motion changes it. Its duration is 0 when nothing should move.
