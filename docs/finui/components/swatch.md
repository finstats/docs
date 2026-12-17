---
title: Swatch
description: "Shows a look small: its colours, a corner, a typeface or an icon’s stroke, beside the name of what would give it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Swatch

Shows a look small: its colours, a corner, a typeface or an icon’s stroke, beside the name of what would give it.

[See it live](https://finui.finstats.no/#/swatch){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/swatch.tsx){ .md-button }

```tsx
import { Button } from '@/components/ui/button';
import { Swatch } from '@/components/ui/swatch';

export function PaletteButton() {
  return (
    <Button>
      <Swatch colours={['var(--series-1)', 'var(--series-2)', 'var(--series-3)']} />
      Washi
    </Button>
  );
}
```

## Import

```tsx
import { Swatch, CornerSwatch, TypeSwatch, StrokeSwatch } from '@/components/ui/swatch';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

In a picker of looks, palettes, radii, fonts: beside each option, so it is seen before it is chosen.

**Not for:** Saying anything on its own: a swatch is beside a name, or has a label. A chart’s legend (that is the chart’s own key).

**Comes as:** stack, halves, dots, bars, corner, type, stroke.

## Props

One marked * has to be given.

### `<Swatch>`

A look's colours, small, beside its name.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `colours` * | `string[]` |  | Any CSS colours. |
| `shape` | `'stack' | 'halves' | 'dots' | 'bars'` | `'stack'` | Overlapping, a day and a night half, dots or bars. |
| `label` | `string` |  | Its name, for a swatch that stands alone. Beside a name it would only repeat it, so it is hidden. |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

### `<CornerSwatch>`

A corner rounded as `radius` rounds it.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `radius` * | `string` | A corner rounded by it. |

</div>

### `<TypeSwatch>`

Aa in a typeface.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `family` * | `string` | Aa in that typeface. |

</div>

### `<StrokeSwatch>`

An icon drawn at a stroke width.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `width` * | `string | number` |  | An icon drawn at that stroke. |
| `name` | `IconName` | `'sparkle'` | Another icon than the sparkle. |

</div>

## Keyboard and accessibility

Hidden from screen readers (`aria-hidden`) beside a name it repeats; `role="img"` with an `aria-label` when it stands alone.
