---
title: Stat tile
description: "Shows one number with its label, and how it changed since the period before."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Stat tile

Shows one number with its label, and how it changed since the period before.

[See it live](https://finui.finstats.no/#/stat-tile){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/stat-tile.tsx){ .md-button }

```tsx
import { StatTile, StatTiles } from '@/components/ui/stat-tile';

export function ThisWeek() {
  return (
    <StatTiles three>
      <StatTile label="Watch time" value="42h" current={42} previous={36} vsLabel="vs last week" />
      <StatTile label="Plays" value="128" current={128} previous={140} vsLabel="vs last week" />
      <StatTile label="People" value="5" hint="alice most of all" />
    </StatTiles>
  );
}
```

## Import

```tsx
import { StatTile, StatTileButton, StatTiles } from '@/components/ui/stat-tile';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

A row of the few numbers a page is about (`StatTiles`). `StatTileButton` when a tile also picks what is shown below it. The row three for three tiles, quiet for figures that support rather than lead. Three, four, six or eight tiles keep their rows even: never one left alone under the others.

**Not for:** A tile for a sentence. More than six in a row. A change without the period it compares with (`vsLabel`).

**Comes as:** plain, with a change, with a hint, pressable, quiet row.

## More examples

### With a line beside the number

```tsx
import { Sparkline } from '@/components/ui/sparkline';
import { StatTile, StatTiles } from '@/components/ui/stat-tile';

const WEEKS = [12, 15, 14, 19, 22, 27, 34];

export function PlaysTile() {
  return (
    <StatTiles>
      <StatTile
        label="Plays this week"
        value="34"
        current={34}
        previous={27}
        vsLabel="vs last week"
        spark={<Sparkline values={WEEKS} label="Plays each week, rising from 12 to 34" />}
      />
    </StatTiles>
  );
}
```

### That picks what is shown below

```tsx
import { useState } from 'react';
import { StatTileButton, StatTiles } from '@/components/ui/stat-tile';

const PROBLEMS = [
  { key: 'poster', label: 'No poster', titles: ['Agent 327', 'Caminandes'] },
  { key: 'subtitles', label: 'No subtitles', titles: ['Sintel'] },
];

export function LibraryProblems() {
  const [shown, setShown] = useState('poster');

  return (
    <>
      <StatTiles>
        {PROBLEMS.map(({ key, label, titles }) => (
          <StatTileButton
            key={key}
            label={label}
            value={String(titles.length)}
            pressed={shown === key}
            onClick={() => setShown(key)}
          />
        ))}
      </StatTiles>
      <p>{PROBLEMS.find(({ key }) => key === shown)?.titles.join(', ')}</p>
    </>
  );
}
```

## Props

One marked * has to be given.

### `<StatTile>`

One number that matters, with its label and how it moved since the period before.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `label` * | `ReactNode` | The number and what it is. |
| `value` * | `ReactNode` | The number and what it is. |
| `title` | `string` | The exact value, shown when the rounded one is pointed at. |
| `current` | `number | null` | This period's figure and the one before it: together they say how it moved. |
| `previous` | `number | null` | This period’s figure and the one before it: together they make the change. |
| `vsLabel` | `ReactNode` | What it is compared with: "vs last week". |
| `spark` | `ReactNode` | A small chart beside the value. |
| `hint` | `ReactNode` | A word under the value when there is no change to show. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<StatTileButton>`

A tile that also picks what is shown below it.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` * | `ReactNode` |  | Its words. |
| `value` * | `ReactNode` |  | Its value. |
| `hint` | `ReactNode` |  | A line under the value. |
| `pressed` | `boolean` | `false` | It is the one whose list is shown. |
| `quiet` | `boolean` |  | Its value is drawn faint: there is nothing behind it. |

</div>

Everything a `<button>` takes: `onClick`, `title`.

### `<StatTiles>`

A row of tiles that comes out even: never one left alone under the others.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `three` | `boolean` | Three of them, a little wider. |
| `quiet` | `boolean` | Smaller and without a ground: figures that support rather than lead. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

Text throughout; the change is said in words and a sign (+12%), not only by its colour and arrow. A pressable tile is a button with `aria-pressed`.

**States:** up, down, no change, new, pressed.
