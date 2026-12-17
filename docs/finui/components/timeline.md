---
title: Timeline
description: "Shows what happened, newest first, along a line: when, what, and a line more."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Timeline

Shows what happened, newest first, along a line: when, what, and a line more.

[See it live](https://finui.finstats.no/#/timeline){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/timeline.tsx){ .md-button }

```tsx
import { Timeline } from '@/components/ui/timeline';

const HOUR = 60 * 60 * 1000;

export function LastNight() {
  const now = Date.now();

  return (
    <Timeline
      events={[
        { at: now - HOUR, title: 'alice finished Sintel', detail: 'Living room TV', icon: 'check' },
        { at: now - 2 * HOUR, title: 'The backup failed', detail: 'The disk is full', icon: 'alert', tone: 'critical' },
        { at: now - 26 * HOUR, title: 'bob started Big Buck Bunny', icon: 'play' },
      ]}
    />
  );
}
```

## Import

```tsx
import { Timeline } from '@/components/ui/timeline';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

An activity feed, a play’s pauses and seeks, a server’s log in brief. `days` puts the events under each day’s name; tone marks what went well or wrong.

**Not for:** A table of many columns to sort (`data-table`). Steps still to do ([steps](steps.md)).

**Comes as:** by day, one list, with icons, good, warning, critical.

## Props

One marked * has to be given.

### `<Timeline>`

What happened, newest first, along a line.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `events` * | `TimelineEvent[]` |  | In any order: the newest is shown first. |
| `days` | `boolean` | `true` | Under each day's name; `false` for one list. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

#### `TimelineEvent`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `at` * | `number` | When it happened, in ms. |
| `title` * | `ReactNode` | Its heading. |
| `detail` | `ReactNode` | A line more. |
| `icon` | `IconName | null` | The icon before its words. |
| `tone` | `'good' | 'warning' | 'critical'` | What went well or wrong. The words say so too: the mark only repeats it. |

</div>

## Keyboard and accessibility

Ordered lists, each under its day’s heading; every time is a `<time>` with its moment; a tone is said in the words, the mark only repeats it.
