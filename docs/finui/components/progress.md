---
title: Progress
description: "Shows how far along something happening now is, and the time left once there is a rate to tell it from."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Progress

Shows how far along something happening now is, and the time left once there is a rate to tell it from.

[See it live](https://finui.finstats.no/#/progress){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/progress.tsx){ .md-button }

```tsx
import { useEffect, useState } from 'react';
import { ProgressBar } from '@/components/ui/progress';

const FILES = 12;

export function CopyingFiles() {
  const [seconds, setSeconds] = useState(0);
  const copied = Math.min(FILES, seconds);

  useEffect(() => {
    if (copied === FILES) return;
    const timer = setTimeout(() => setSeconds(seconds + 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, copied]);

  return (
    <ProgressBar
      label="Copying the backup"
      value={copied / FILES}
      elapsed={seconds}
      detail={`${copied} of ${FILES} files`}
      tone={copied === FILES ? 'good' : 'accent'}
    />
  );
}
```

## Import

```tsx
import { ProgressBar, ProgressRing } from '@/components/ui/progress';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

A download, an import, a library read, a backup. `elapsed` lets it say the time left from the rate so far; `detail` says what is counted. A ring in a small place.

**Not for:** A measure that is not moving ([meter](meter.md): storage used, a share watched). A guess: with no share known it says Working, never a number.

**Comes as:** a bar, a ring, working (no share known), with the time left, good or critical.

## More examples

### A ring, and one that cannot say how far

With `value={null}` it says that it is working, and never guesses a number.

```tsx
import { ProgressBar, ProgressRing } from '@/components/ui/progress';

export function TwoJobs() {
  return (
    <>
      <ProgressRing label="Sintel" value={0.72} />
      <ProgressBar label="Looking for new titles" value={null} />
    </>
  );
}
```

## Props

One marked * has to be given.

### `<ProgressBar>`

How far along something happening now is: a bar, the share in words, and the time left once there is a rate.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | What is under way. |
| `value` | `number | null` | `null` | From 0 to 1; null says it is working, with no share known. |
| `elapsed` | `number | null` |  | Seconds so far: from them comes the time left. |
| `detail` | `ReactNode` |  | What is counted: "8 of 12 files". |
| `tone` | `'accent' | 'good' | 'critical'` | `'accent'` | What colour the bar has: how it is going. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<ProgressRing>`

The same share as a ring, for a small place: a card's corner, a button.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | Its words. |
| `value` | `number | null` | `null` | From 0 to 1; null says it is working, with no share known. |
| `size` | `number` | `40` | Its width and height, in px. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

`role="progressbar"` with `aria-valuenow` and an `aria-valuetext` that says the time left; working leaves the value out, as the role asks.

**States:** under way, working, done.
