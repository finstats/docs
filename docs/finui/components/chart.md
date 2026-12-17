---
title: Chart
description: "Holds what every FinUI chart shares: its figure and title, a legend, the table twin, colours by place, drawing at its width, a tooltip for pointer and keys."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Chart

Holds what every FinUI chart shares: its figure and title, a legend, the table twin, colours by place, drawing at its width, a tooltip for pointer and keys.

[See it live](https://finui.finstats.no/#/chart){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/chart.tsx){ .md-button }

```tsx
import { ChartFigure, Legend, TableTwin, tone, useMarks, useWidth } from '@/components/ui/chart';

const PARTS = [{ name: 'Direct play', value: 70 }, { name: 'Transcoded', value: 30 }];

// A chart FinUI does not have, made of the pieces it does: one bar, split in two. Its tooltip is the app's: draw
// <Tooltip /> (components/ui/tooltip) once, for every chart in it.
export function HowItPlays() {
  const [box, width] = useWidth<HTMLDivElement>();
  const start = (i: number) => PARTS.slice(0, i).reduce((x, part) => x + (part.value / 100) * width, 0);

  const { active, target } = useMarks({
    count: PARTS.length,
    label: 'How it plays: 70% direct, 30% transcoded',
    indexAt: (event) => (event.clientX - event.currentTarget.getBoundingClientRect().left < start(1) ? 0 : 1),
    read: (i) => {
      const { left, top, bottom } = box.current!.getBoundingClientRect();
      const { name, value } = PARTS[i]!;
      return {
        mark: { left: left + start(i), top, bottom, width: (value / 100) * width },
        title: name,
        rows: [{ color: tone(i), value: `${value}%`, label: 'of plays' }],
      };
    },
  });

  return (
    <ChartFigure
      title="How it plays"
      legend={<Legend items={PARTS} />}
      table={<TableTwin caption="How it plays" head={['', '%']} rows={PARTS.map(({ name, value }) => [name, `${value}`])} />}
    >
      <div ref={box} className="fui-chart__target" {...target}>
        <svg className="fui-chart__plot" width={width} height={24} aria-hidden="true">
          {PARTS.map(({ name, value }, i) => (
            <rect
              key={name}
              x={start(i)}
              width={(value / 100) * width}
              height={24}
              opacity={active === i ? 1 : 0.8}
              style={{ fill: tone(i) }}
            />
          ))}
        </svg>
      </div>
    </ChartFigure>
  );
}
```

## Import

```tsx
import {
  ChartFigure, Legend, TableTwin, ValueAxis, LabelAxis, useWidth, useMarks,
  tone, foldSeries, axisWidth,
} from '@/components/ui/chart';
```

It comes with the rest of [FinUI](../using.md), and is built with [Tooltip](tooltip.md).

## When to use it

Building a chart FinUI does not have: `ChartFigure` around an SVG drawn at useWidth’s width, Legend for two series or more, `TableTwin` with the same numbers, useMarks for the tooltip. The chart components are built of these.

**Not for:** A second axis on one chart (two charts). Colour as the only way to tell series apart (the legend is always there). A fifth series (foldSeries makes it Other).

**Comes as:** a legend, a legend with values, a title and a line under it.

## Props

One marked * has to be given.

### `<ChartFigure>`

A chart's figure: its title (and a line under it), the legend, the plot, the table twin.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `ReactNode` | What the chart shows. |
| `sub` | `ReactNode` | A line under the title. |
| `legend` | `ReactNode` | A `<Legend>`. |
| `table` | `ReactNode` | The same numbers as a `<TableTwin>`. |
| `className` | `string` | A class of yours, beside its own. |
| `children` * | `ReactNode` | The plot. |

</div>

### `<Legend>`

The key: a swatch of each series' colour beside its name in the text's own colour, and its value when given.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `items` * | `readonly LegendItem[]` | `{ name, value?, colour? }[]`; a colour left out is its place’s. |

</div>

#### `LegendItem`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `value` | `ReactNode` | Its value. |
| `colour` | `string` | Without one it has its place's. |

</div>

### `<TableTwin>`

The numbers as a table, for whoever cannot see the chart.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `caption` * | `string` | What the numbers are. |
| `head` * | `readonly string[]` | The columns' names. |
| `rows` * | `readonly (readonly string[])[]` | The cells, the first of each row its name. |

</div>

### `<ValueAxis>`

The values up the side, with a line across the plot at each.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `ticks` * | `readonly number[]` | The values up the side, a line across the plot at each; `axisWidth(ticks, format)` is the room they need. |
| `y` * | `(value: number) => number` | A value's place down the plot. |
| `left` * | `number` | The values up the side, a line across the plot at each; `axisWidth(ticks, format)` is the room they need. |
| `right` * | `number` | The values up the side, a line across the plot at each; `axisWidth(ticks, format)` is the room they need. |
| `format` * | `(value: number) => string` | The values up the side, a line across the plot at each; `axisWidth(ticks, format)` is the room they need. |

</div>

### `<LabelAxis>`

The names along the bottom (or the top), as many as there is room for.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `labels` * | `readonly string[]` | The names along the bottom, every nth of them (labelStep). |
| `x` * | `(index: number) => number` | A label's place along the plot, by its index. |
| `y` * | `number` | The names along the bottom, every nth of them (labelStep). |
| `step` * | `number` | Only every nth is written: `labelStep()`. |
| `flush` | `boolean` | The first starts at its place and the last ends there, instead of both standing in the middle of it. |

</div>

### `useWidth()`

The width of the element the ref is on, in whole px, kept as it changes. `fallback` stands in where it has none yet.

```ts
useWidth<E extends HTMLElement>(fallback = 560): [ref: RefObject<E | null>, width: number]
```

### `useMarks()`

Marks along a plot that a pointer and the arrow keys move a tooltip between. `target` goes on the plot's HTML box, which becomes one tab stop named by `label`; `active` is the mark being read, −1 for none.

```ts
useMarks(options: Marks): { active, target }
```

#### `Marks`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `count` * | `number` | How many there are to move between. |
| `label` * | `string` | The plot, said in words. |
| `indexAt` * | `(event: PointerEvent<HTMLElement>) => number` | The mark under the pointer, or a number that is none. |
| `read` * | `(index: number) => Reading` |  |

</div>

#### `Reading`

What the tooltip says of one mark, and where the mark is in the window.

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `mark` * | `TooltipMark` |  |
| `title` * | `ReactNode` | Its heading. |
| `rows` * | `TipRow[]` |  |
| `total` | `TipRow` | All of them together. |

</div>

#### `TipRow`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `value` * | `ReactNode` | Its value. |
| `label` * | `ReactNode` | Its words. |
| `color` | `string` | The colour of its mark in the chart. |

</div>

```ts
type TooltipMark = Pick<DOMRect, 'left' | 'top' | 'bottom' | 'width'>;
```

### `tone()`

A series' colour, by its place. A chart shows at most four: the rest are folded into Other before they get here.

```ts
tone(i: number): string
```

### `foldSeries()`

Series folded to four: the fourth and on become Other.

```ts
foldSeries(series: readonly Series[], other = 'Other'): readonly Series[]
```

#### `Series`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `values` * | `readonly number[]` | One per category or moment; a missing one is 0. |
| `colour` | `string` | A token of its own (a total that is nobody's, say). Without one it has its place's. |

</div>

### `axisWidth()`

The room the values up the side need.

```ts
axisWidth(ticks: readonly number[], format: (n: number) => string): number
```

### Besides

- `compact(n)`: 1,284 · 12.9K · 4.2M

## Keyboard and accessibility

A `<figure>` named by its `<figcaption>`; the plot is one tab stop whose arrows move a tooltip along it; every number is in a table screen readers read instead of the picture.
