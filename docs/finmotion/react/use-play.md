---
title: "usePlay()"
description: "An element to move and the function that moves it: keyframes of your own, on one of the springs."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `usePlay()`

An element to move and the function that moves it: keyframes of your own, on one of the springs.

[See it move](https://finmotion.finstats.no/#/part/use-play){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/hooks.ts){ .md-button }

```tsx
import { useState } from 'react';
import { usePlay } from '@/components/motion/hooks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

export function LikeButton() {
  const [likes, setLikes] = useState(12);
  const [heart, play] = usePlay<HTMLSpanElement>();

  function like() {
    setLikes(likes + 1);
    play([{ scale: 0.4, rotate: '-20deg' }, { scale: 1, rotate: '0deg' }], 'drift');
  }

  return (
    <Button onClick={like}>
      <span ref={heart} style={{ display: 'inline-flex' }}><Icon name="heart" size={15} /></span>
      {likes} likes
    </Button>
  );
}
```

## Import

```tsx
import { usePlay } from '@/components/motion/hooks';
```

**When:** when you say so. It moves on [drift](../springs.md).

## What it takes

```ts
usePlay<E extends Element>(): readonly [RefObject<E | null>, (frames: Keyframe[], name?: SpringName | undefined, options?: PlayOptions | undefined) => Animation | undefined]
```

An element to move, and the function that moves it: `const [card, play] = usePlay<HTMLDivElement>()`, then `play([{ scale: 0.9 }, { scale: 1 }], 'snap')`. It answers the Animation.
