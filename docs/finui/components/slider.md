---
title: Slider
description: "Picks a number along a track, or a stretch of it between two thumbs, by dragging, pressing or the keys."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Slider

Picks a number along a track, or a stretch of it between two thumbs, by dragging, pressing or the keys.

[See it live](https://finui.finstats.no/#/slider){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/slider.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Slider } from '@/components/ui/slider';

const FILMS = [
  { title: 'Big Buck Bunny', year: 2008 },
  { title: 'Sintel', year: 2010 },
  { title: 'Cosmos Laundromat', year: 2015 },
  { title: 'Spring', year: 2019 },
];

export function ReleaseYears() {
  const [years, setYears] = useState<[number, number]>([2009, 2016]);
  const [from, to] = years;
  const shown = FILMS.filter((film) => film.year >= from && film.year <= to);

  return (
    <div style={{ width: 'min(100%, 360px)' }}>
      <Slider label="Release years" min={2000} max={2030} marks={[2000, 2015, 2030]} value={years} onChange={setYears} />
      <p>{shown.map((film) => film.title).join(', ') || 'Nothing from those years'}</p>
    </div>
  );
}
```

## Import

```tsx
import { Slider } from '@/components/ui/slider';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

A value whose place in a range matters more than its digits: a minimum play length, a quality, a span of years. `format` says the value as words; `marks` name points under the track.

**Not for:** An exact number somebody types ([number-stepper](number-stepper.md)). A choice of three named options ([segmented](segmented.md)).

**Comes as:** one thumb, two thumbs (a range), with marks, disabled.

## More examples

### One thumb

`format` says the value in words, on the screen and to a screen reader.

```tsx
import { useState } from 'react';
import { Slider } from '@/components/ui/slider';

export function ShortestPlay() {
  const [minutes, setMinutes] = useState(5);

  return (
    <Slider
      label="Leave out plays shorter than"
      min={0}
      max={30}
      step={5}
      format={(value) => `${value} min`}
      value={minutes}
      onChange={setMinutes}
    />
  );
}
```

## Props

One marked * has to be given.

### `<Slider>`

A number picked along a track, or a stretch of it between two thumbs, by dragging, pressing the track, or the keys.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `string` |  | Names it. |
| `value` | `Value` |  | A number, or \[from, to\] for two thumbs. |
| `defaultValue` | `Value` |  | The value to begin with, for a slider that holds its own state. |
| `onChange` | `(value: Value extends number ? number : [number, number]) => void` |  | In the same shape. |
| `min` | `number` | `0` | The track’s start; 0 unless told. |
| `max` | `number` | `100` | The track’s end; 100 unless told. |
| `step` | `number` | `1` | How far apart the values are; 1 unless told. |
| `format` | `(value: number) => string` | `String` | A value in words, shown and read out: "30 min". |
| `marks` | `number[]` | `[]` | Values named under the track. |
| `disabled` | `boolean` | `false` | Shown, not to be moved. |
| `hideLabel` | `boolean` | `false` | Shows only the value, in a row that names the slider already; a screen reader still hears the name. |
| `hideValue` | `boolean` | `false` | Leaves out the value, where it is written beside the slider already. |
| `thumbNames` | `[from: string, to: string]` | `bothEnds(label)` | What the two thumbs are called, for a screen reader: "From" and "To". |

</div>

## Keyboard and accessibility

Each thumb is `role="slider"` with `aria-valuemin`, -max, -now and `aria-valuetext` from format; arrows move a step, Page Up and Down a tenth, Home and End the ends.

**States:** dragging, focus-visible, disabled.
