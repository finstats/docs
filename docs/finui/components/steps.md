---
title: Steps
description: "Shows the way through a wizard: which steps are done, which is now, which are to come."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Steps

Shows the way through a wizard: which steps are done, which is now, which are to come.

[See it live](https://finui.finstats.no/#/steps){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/steps.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Steps } from '@/components/ui/steps';

const STEPS = [{ label: 'Address' }, { label: 'Sign in' }, { label: 'Done' }];

export function SetupWizard() {
  const [current, setCurrent] = useState(0);
  const done = STEPS.map((_, i) => i).filter((i) => i < current);

  return (
    <>
      <Steps steps={STEPS} current={current} done={done} onGo={setCurrent} />
      <Button variant="primary" disabled={current === STEPS.length - 1} onClick={() => setCurrent(current + 1)}>
        Next
      </Button>
    </>
  );
}
```

## Import

```tsx
import { Steps } from '@/components/ui/steps';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

A setup, an import, anything done in a fixed order of a few steps. `onGo` lets a step done be gone back to, and the next once this one is done.

**Not for:** Views of one thing in any order ([tabs](tabs.md)). A long form that could be one page.

**Comes as:** across, down, with a line under each name.

## Props

One marked * has to be given.

### `<Steps>`

The way through a wizard: the steps done ticked, the one now marked, the rest to come.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `steps` * | `Step[]` |  | `{ label, detail? }[]`. |
| `current` | `number` | `0` | The index of the step now. |
| `done` | `number[]` | `[]` | The indexes of those finished. |
| `onGo` | `(step: number) => void` |  | Makes the steps that can be gone to buttons: back to any done, forward to the next once this one is done. |
| `vertical` | `boolean` |  | Down the side rather than across. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

#### `Step`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `label` * | `ReactNode` | Its words. |
| `detail` | `ReactNode` | A line under the label. |

</div>

## Keyboard and accessibility

An ordered list named Steps; the step now says `aria-current="step"`; a step that can be gone to is a button; `done` and to come are told by the mark and the order, never by colour alone.

**States:** done (ticked), current (`aria-current="step"`), to come.
