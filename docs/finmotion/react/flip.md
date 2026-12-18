---
title: "Flip"
description: "A list whose children move from where they were to where a render puts them: sorted, shuffled, or making room for one that came or went."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `<Flip>`

A list whose children move from where they were to where a render puts them: sorted, shuffled, or making room for one that came or went.

[See it move](https://finmotion.finstats.no/#/part/flip){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/flip.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Flip } from '@/components/motion/flip';
import { Chip } from '@/components/ui/chip';
import { Segmented } from '@/components/ui/segmented';

const PEOPLE = [
  { name: 'alice', hours: 20, plays: 29 },
  { name: 'bob', hours: 14, plays: 40 },
  { name: 'carol', hours: 25, plays: 18 },
  { name: 'dave', hours: 8, plays: 33 },
];

export function Leaderboard() {
  const [by, setBy] = useState<'hours' | 'plays'>('hours');
  const ranked = PEOPLE.toSorted((a, b) => b[by] - a[by]);

  return (
    <div style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
      <Segmented
        label="Ranked by"
        value={by}
        onChange={setBy}
        options={[{ value: 'hours', label: 'Hours' }, { value: 'plays', label: 'Plays' }]}
      />
      <Flip as="ol" style={{ display: 'grid', gap: 8, padding: 0, listStyle: 'none' }}>
        {ranked.map((person) => (
          <li key={person.name}><Chip>{person.name} <span className="mono">{person[by]}</span></Chip></li>
        ))}
      </Flip>
    </div>
  );
}
```

## Import

```tsx
import { Flip } from '@/components/motion/flip';
```

**When:** when its children change places. It moves on [settle](../springs.md).

## Props

A list whose children move from where they were to where a render puts them: sorted, shuffled, or making room for one that came or went. Each child needs its `key`, which is how React knows it moved.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'div'` | The element that holds the children: `'ul'`, `'tbody'`, a `'div'` unless said. |
| `name` | `'settle' | 'snap' | 'drift' | 'glide'` |  | The spring it moves on. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.
