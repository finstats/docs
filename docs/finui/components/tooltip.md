---
title: Tooltip
description: "Shows the numbers behind one mark of a chart, beside it, while it is pointed at or focused."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Tooltip

Shows the numbers behind one mark of a chart, beside it, while it is pointed at or focused.

[See it live](https://finui.finstats.no/#/tooltip){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/tooltip.tsx){ .md-button }

```tsx
import type { SyntheticEvent } from 'react';
import { hideTip, showTip, TipRows, Tooltip } from '@/components/ui/tooltip';

const DAYS = [
  { day: 'Friday', films: '2h 10m', episodes: '48m' },
  { day: 'Saturday', films: '4h 02m', episodes: '1h 30m' },
];

export function WeekendHours() {
  const show = (event: SyntheticEvent, { day, films, episodes }: (typeof DAYS)[number]) => {
    const rows = [
      { color: 'var(--series-1)', value: films, label: 'Films' },
      { color: 'var(--series-2)', value: episodes, label: 'Episodes' },
    ];
    showTip(event.currentTarget.getBoundingClientRect(), <TipRows title={day} rows={rows} />);
  };

  return (
    <>
      {DAYS.map((day) => (
        <button
          key={day.day}
          type="button"
          onPointerEnter={(event) => show(event, day)}
          onPointerLeave={hideTip}
          onFocus={(event) => show(event, day)}
          onBlur={hideTip}
        >
          {day.day}
        </button>
      ))}
      {/* Once in an app, wherever its frame is. */}
      <Tooltip />
    </>
  );
}
```

## Import

```tsx
import { Tooltip, showTip, hideTip, tipShown, TipRows } from '@/components/ui/tooltip';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Charts and the map. An app draws one `<Tooltip />`; `showTip(mark, content)` on pointer or focus fills it, `hideTip()` on leave. `<TipRows>` for a title and coloured rows.

**Not for:** Anything that cannot be had another way: every chart has a table twin, and the tooltip only repeats what the table says.

**Comes as:** rows with colour keys, with a total.

## Props

One marked * has to be given.

### `<Tooltip>`

The page's one floating box, beside whatever the pointer or the keyboard is on: a chart's column, a dot on a map. An app draws it once, anywhere, and `showTip()` fills it.

### `showTip()`

Show `content` beside `mark`, in place of whatever was shown. Drawn by the app's one `<Tooltip />`.

```ts
showTip(mark: TooltipMark, content: ReactNode): void
```

```ts
type TooltipMark = Pick<DOMRect, 'left' | 'top' | 'bottom' | 'width'>;
```

### `hideTip()`

Takes it away

```ts
hideTip(): void
```

### `tipShown()`

Is a tooltip on screen? Anything may have hidden it since it was shown: a scroll hides every one.

```ts
tipShown(): boolean
```

### `<TipRows>`

A title and the numbers under it, each with its colour: what most charts show in a tooltip.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `title` * | `ReactNode` | The line above. |
| `rows` * | `TipRow[]` | `[{ color, value, label }]`. |
| `total` | `TipRow | null` | A line above the rows, for all of them. |

</div>

#### `TipRow`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `value` * | `ReactNode` | Its value. |
| `label` * | `ReactNode` | Its words. |
| `color` | `string` | The colour of its mark in the chart. |

</div>

## Keyboard and accessibility

`role="tooltip"`; the same numbers are in the chart’s table for screen readers and keyboards.

**States:** shown, hidden (a scroll hides it).
