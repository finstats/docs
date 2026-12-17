---
title: "useFollower()"
description: "Values that chase a target on a spring: a new target bends the movement in flight rather than waiting for it to end, which is what a pointer needs."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `useFollower()`

Values that chase a target on a spring: a new target bends the movement in flight rather than waiting for it to end, which is what a pointer needs.

[See it move](https://finmotion.finstats.no/#/part/use-follower){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/hooks.ts){ .md-button }

```tsx
import { useRef, type PointerEvent } from 'react';
import { useFollower } from '@/components/motion/hooks';
import { Chip } from '@/components/ui/chip';

export function FollowThePointer() {
  const chip = useRef<HTMLDivElement>(null);
  const place = useFollower({ x: 0, y: 0 }, ({ x, y }) => {
    chip.current!.style.translate = `${x}px ${y}px`;
  });

  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    place.to({ x: event.clientX - box.left - box.width / 2, y: event.clientY - box.top - box.height / 2 }, 'settle');
  }

  return (
    <div
      onPointerMove={follow}
      onPointerLeave={() => place.to({ x: 0, y: 0 }, 'drift')}
      style={{ display: 'grid', placeItems: 'center', width: '100%', height: 280 }}
    >
      <div ref={chip} style={{ pointerEvents: 'none' }}><Chip>Point at me</Chip></div>
    </div>
  );
}
```

## Import

```tsx
import { useFollower } from '@/components/motion/hooks';
```

**When:** every time its target moves. It moves on [settle](../springs.md) and [drift](../springs.md).

## What it takes

```ts
useFollower<V extends Record<string, number>>(start: V, apply: (values: V) => void, name?: SpringName): Follower<V>
```

Values that chase a target on a spring, for what follows a pointer: `apply` paints them, on every frame and without a render. `at.to({ x, y })` gives a new target, `at.jump({ x, y })` is there at once.
