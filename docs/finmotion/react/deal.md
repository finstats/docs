---
title: "Deal"
description: "Deals its children in one after another, like cards onto a table. One that comes later is dealt in as it comes."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `<Deal>`

Deals its children in one after another, like cards onto a table. One that comes later is dealt in as it comes.

[See it move](https://finmotion.finstats.no/#/part/deal){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/deal.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Deal } from '@/components/motion/deal';
import { Button } from '@/components/ui/button';
import { Poster } from '@/components/ui/poster';

const FILMS = ['Big Buck Bunny', 'Sintel', 'Tears of Steel', 'Spring', 'Agent 327', 'Caminandes', 'Elephants Dream', 'Cosmos Laundromat'];

export function NewInTheLibrary() {
  const [count, setCount] = useState(4);

  return (
    <div style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
      <Deal style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
        {FILMS.slice(0, count).map((name) => <Poster key={name} name={name} size="md" />)}
      </Deal>
      {count < FILMS.length && <Button onClick={() => setCount(FILMS.length)}>Show the rest</Button>}
    </div>
  );
}
```

## Import

```tsx
import { Deal } from '@/components/motion/deal';
```

**When:** the first time it is seen. It moves on [drift](../springs.md).

## Props

Deals its children in one after another, like cards onto a table, the first time it is seen. One that comes later is dealt in as it comes.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'div'` | The element that holds the children: `'ul'`, `'tbody'`, a `'div'` unless said. |
| `name` | `'settle' | 'snap' | 'drift' | 'glide'` |  | The spring it moves on. |
| `every` | `number` |  | The time between one and the next, in ms: a little of the spring, unless said. |
| `rise` | `number` |  | How far below its place each starts, in px. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.
