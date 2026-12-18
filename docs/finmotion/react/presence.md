---
title: "Presence"
description: "What comes and goes rises in as it arrives, and drops away before it is taken off the page, with what it last said."
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# `<Presence>`

What comes and goes rises in as it arrives, and drops away before it is taken off the page, with what it last said.

[See it move](https://finmotion.finstats.no/#/part/presence){ .md-button .md-button--primary } [The source](https://github.com/finstats/finmotion/blob/main/components/motion/presence.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Presence } from '@/components/motion/presence';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';

export function UnsavedChanges() {
  const [changed, setChanged] = useState(false);

  return (
    <div style={{ display: 'grid', gap: 14, minHeight: 140, alignContent: 'start' }}>
      <div><Button disabled={changed} onClick={() => setChanged(true)}>Change something</Button></div>
      <Presence show={changed}>
        <Callout
          title="You have unsaved changes"
          action={<Button size="sm" variant="primary" onClick={() => setChanged(false)}>Save</Button>}
        >
          They are lost when you leave the page.
        </Callout>
      </Presence>
    </div>
  );
}
```

## Import

```tsx
import { Presence } from '@/components/motion/presence';
```

**When:** when it comes and goes. It moves on [settle](../springs.md) and [snap](../springs.md).

## Props

What comes and goes: it rises in as it arrives, and drops away before it is taken off the page, with what it last said.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `show` * | `boolean` | Is it there? |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.
