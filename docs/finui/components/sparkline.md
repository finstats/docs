---
title: Sparkline
description: "Shows a measure’s recent shape, small enough to sit beside its number."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Sparkline

Shows a measure’s recent shape, small enough to sit beside its number.

[See it live](https://finui.finstats.no/#/sparkline){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/sparkline.tsx){ .md-button }

```tsx
import { Sparkline } from '@/components/ui/sparkline';

const PLAYS = [12, 18, 15, 22, 19, 25, 21, 28, 24, 31, 27, 34];

export function PlaysThisWeek() {
  return (
    <p>
      <strong>{PLAYS[PLAYS.length - 1]}</strong> plays this week{' '}
      <Sparkline values={PLAYS} label={`Plays each week, from ${PLAYS[0]} to ${PLAYS[PLAYS.length - 1]}`} />
    </p>
  );
}
```

## Import

```tsx
import { Sparkline } from '@/components/ui/sparkline';
```

It comes with the rest of [FinUI](../using.md), and is built with [Chart](chart.md).

## When to use it

Beside a stat tile’s value ([stat-tile](stat-tile.md)’s spark), in a table cell, in a list row: where it was going, not what it was. `label` says it in words.

**Not for:** Anything to read a value from ([line-chart](line-chart.md)). Several series (it is one line).

**Comes as:** with a wash, a line alone, wider.

## Props

One marked * has to be given.

### `<Sparkline>`

A measure's recent shape, beside its number.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `values` * | `readonly number[]` |  | The measure, oldest first. |
| `label` * | `string` |  | Says it for those who cannot see it: "Plays each week, rising from 12 to 34". |
| `width` | `number` | `96` | In px. |
| `height` | `number` | `28` | In px, 96 × 28 unless given. |
| `area` | `boolean` | `true` | The wash under the line. |

</div>

## Keyboard and accessibility

`role="img"` named by its label ("Plays each week, rising from 12 to 34"); the number it sits beside carries the value.
