---
title: "Motion"
description: "What puts FinMotion on a page: rendered once, around the app or beside it, it moves the FinUI components there now and the ones drawn later, in a portal too."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `<Motion>`

What puts FinMotion on a page: rendered once, around the app or beside it, it moves the FinUI components there now and the ones drawn later, in a portal too.

[See it move](https://finmotion.finstats.no/#/part/motion){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/motion.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Motion } from '@/components/motion/motion';
import { Drawer } from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';

// Once, around the app: every FinUI component in it moves, the drawer in its portal too.
export function App() {
  const [isOpen, setOpen] = useState(false);
  const [isPublic, setPublic] = useState(true);

  return (
    <Motion>
      <Button variant="primary" onClick={() => setOpen(true)}>Profile settings</Button>
      <Drawer title="Profile" open={isOpen} onClose={() => setOpen(false)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Toggle checked={isPublic} onChange={setPublic} aria-labelledby="profile-public" />
          <span id="profile-public">Anyone with the link sees it</span>
        </div>
      </Drawer>
    </Motion>
  );
}
```

## Import

```tsx
import { Motion } from '@/components/motion/motion';
```

**When:** while it is on the page.

## Props

Moves the FinUI components on the page, for as long as it is there: render it once, around the app or beside it. What a portal draws moves too.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `parts` | `Part[]` | `PARTS` | The parts to wear: all of them, unless said. `PARTS.filter((part) => part.name !== 'toast')` leaves one out. |
| `children` | `ReactNode` |  | What is in it. |

</div>

#### `Part`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | The part's name, and its files': `'stat-tile'`. |
| `selector` * | `string` | What it moves. Where an `fm-` class opts in, the class is in it, and a page may add and take it away as it likes. |
| `enhance` * | `Stop | void` | Called once for every element that matches, when it is on the page. Answers what stops it and takes away what it added. |

</div>
