---
title: "Odometer"
description: "A number that rolls its digits like a film counter, the rightmost quickest and each on its own spring. The stat tile rolls with it; a page can use it anywhere a number changes."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `<Odometer>`

A number that rolls its digits like a film counter, the rightmost quickest and each on its own spring. The stat tile rolls with it; a page can use it anywhere a number changes.

[See it move](https://finmotion.finstats.no/#/part/odometer){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/odometer.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Odometer } from '@/components/motion/odometer';
import { Button } from '@/components/ui/button';

export function PlaysCounter() {
  const [plays, setPlays] = useState(1284);

  return (
    <div style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
      <p style={{ fontSize: 40, fontWeight: 650 }}>
        <Odometer value={plays.toLocaleString('en')} from="0" /> plays
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button onClick={() => setPlays(plays + 1)}>One more</Button>
        <Button onClick={() => setPlays(plays + 137)}>A busy evening</Button>
        <Button variant="ghost" onClick={() => setPlays(Math.max(0, plays - 50))}>Take 50 back</Button>
      </div>
    </div>
  );
}
```

## Import

```tsx
import { Odometer } from '@/components/motion/odometer';
```

**When:** when its number changes. It moves on [drift](../springs.md) and [snap](../springs.md).

## Props

A number that rolls its digits like a film counter when it changes, so you see by how much and not only to what. What it says is plain text, at rest and on its way.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `value` * | `string | number` | The number as it is written: "1,284", "3h 20m". A new one rolls. |
| `from` | `string | number` | Rolled up from, the first time it is seen. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.
