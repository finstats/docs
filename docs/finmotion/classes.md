---
title: Classes you add
description: The classes that ask FinMotion for an entrance or a flourish, each with an example.
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# Classes you add

What a person does to a component moves at once, everywhere. An entrance or a flourish would be noise on every page that is drawn again, so it waits for a class you add where it belongs.

<div class="fs-stack" markdown>

| Class | On | What it does |
| --- | --- | --- |
| `fm-roll` | [Stat tile](#stat-tile-numbers-roll) | One marked `fm-roll` rolls up from zero the first time it is seen. |
| `fm-film` | [Progress](#progress-progress-on-film) | A progress bar marked `fm-film` runs on film: its track becomes a strip whose frames slide under the gate as the share grows. |
| `fm-arrive` | [Data table](#data-table-rows-that-make-room) | A table marked `fm-arrive` deals its rows in, one after another, the first time it is seen. |
| `fm-develop` | [Poster](#poster-a-poster-develops-and-catches-the-light) | A poster marked `fm-develop` develops like a photograph as its picture arrives. |
| `fm-light` | [Poster](#poster-a-poster-develops-and-catches-the-light) | One marked `fm-light` tips towards the pointer, and a sheen crosses it where the light would fall. |
| `fm-gathers` | [Page header](#page-header-a-header-that-gathers) | A page header marked `fm-gathers` stays at the top of what scrolls and, tied to the scroll and never on a timer, gathers itself in: the title shrinks into a bar, the line under it folds away. |

</div>

## Stat tile: numbers roll

A tile whose figure changes rolls it like a film counter, so you see by how much it moved and not only to what. One marked `fm-roll` rolls up from zero the first time it is seen.

**When:** where the page marks it, on [drift](springs.md) and [snap](springs.md). [See it move](https://finmotion.finstats.no/#/part/stat-tile); the component is FinUI’s [Stat tile](../finui/components/stat-tile.md).

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { StatTile, StatTiles } from '@/components/ui/stat-tile';

const WEEKS = [
  { name: 'This week', watched: '42h 10m', plays: '1,284', people: '5' },
  { name: 'Last week', watched: '47h 05m', plays: '1,377', people: '6' },
  { name: 'Two weeks ago', watched: '39h 52m', plays: '1,191', people: '6' },
];

// A figure that changes rolls to the next. fm-roll rolls it up from zero, too, the first time it is seen.
export function WeekInNumbers() {
  const [at, setAt] = useState(0);
  const { name, watched, plays, people } = WEEKS[at]!;

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <StatTiles three>
        <StatTile className="fm-roll" label="Watch time" value={watched} hint={name} />
        <StatTile className="fm-roll" label="Plays" value={plays} hint={name} />
        <StatTile className="fm-roll" label="People" value={people} hint={name} />
      </StatTiles>
      <div><Button onClick={() => setAt((at + 1) % WEEKS.length)}>Another week</Button></div>
    </div>
  );
}
```

## Progress: progress on film

A progress bar marked `fm-film` runs on film: its track becomes a strip whose frames slide under the gate as the share grows. It is for something played, not something copied.

**When:** where the page marks it, on [settle](springs.md). [See it move](https://finmotion.finstats.no/#/part/progress); the component is FinUI’s [Progress](../finui/components/progress.md).

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/progress';

const FILM = { title: 'Sintel', minutes: 15 };

export function NowPlaying() {
  const [minute, setMinute] = useState(3);

  return (
    <div style={{ display: 'grid', gap: 14, justifyItems: 'start' }}>
      <div style={{ width: '100%' }}>
        <ProgressBar
          className="fm-film"
          label={FILM.title}
          value={minute / FILM.minutes}
          detail={`Minute ${minute} of ${FILM.minutes}, on the living room TV`}
        />
      </div>
      <Button onClick={() => setMinute((minute + 2) % (FILM.minutes + 1))}>Two minutes on</Button>
    </div>
  );
}
```

## Data table: rows that make room

When a FinUI table is sorted, its rows move from where they were to where the sort put them. A table marked `fm-arrive` deals its rows in, one after another, the first time it is seen.

**When:** where the page marks it, on [settle](springs.md) and [drift](springs.md). [See it move](https://finmotion.finstats.no/#/part/data-table); the component is FinUI’s [Data table](../finui/components/data-table.md).

```tsx
import { Card } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';

const FILMS = [
  { title: 'Big Buck Bunny', watched: '3h 12m', size: '4.1 GB', plays: 1204 },
  { title: 'Sintel', watched: '52m', size: '850 MB', plays: 96 },
  { title: 'Tears of Steel', watched: '1d 2h', size: '12 GB', plays: 715 },
  { title: 'Cosmos Laundromat', watched: '4h 40m', size: '310 MB', plays: 41 },
  { title: 'Elephants Dream', watched: '2h 1m', size: '2.2 GB', plays: 380 },
  { title: 'Spring', watched: '8m', size: '160 MB', plays: 7 },
];

// Sorting moves the rows of every table. fm-arrive deals this one's in, too, the first time it is seen.
export function FilmsTable() {
  return (
    <Card title="Films" flush>
      <DataTable
        scrollClassName="fm-arrive"
        rows={FILMS}
        rowKey={(film) => film.title}
        columns={[
          { key: 'title', header: 'Title', cell: (film) => film.title },
          { key: 'watched', header: 'Watch time', align: 'right', cell: (film) => film.watched },
          { key: 'size', header: 'Size', align: 'right', cell: (film) => film.size },
          { key: 'plays', header: 'Plays', align: 'right', cell: (film) => film.plays.toLocaleString('en') },
        ]}
      />
    </Card>
  );
}
```

## Poster: a poster develops, and catches the light

A poster marked `fm-develop` develops like a photograph as its picture arrives. One marked `fm-light` tips towards the pointer, and a sheen crosses it where the light would fall. It is for one large poster, not a grid of them.

**When:** where the page marks it, on [glide](springs.md), [snap](springs.md) and [drift](springs.md). [See it move](https://finmotion.finstats.no/#/part/poster); the component is FinUI’s [Poster](../finui/components/poster.md).

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Poster } from '@/components/ui/poster';

/** A picture nobody has seen yet, in place of a film's own. */
function paint(seed: number) {
  const hue = seed % 360;
  const picture = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 30">
    <rect width="20" height="30" fill="hsl(${hue} 45% 45%)"/>
    <circle cx="13" cy="10" r="4" fill="hsl(${hue + 40} 70% 70%)"/>
    <path d="M0 24 8 17l5 5 3-2 4 4v6H0z" fill="hsl(${hue} 45% 25%)"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(picture)}`;
}

export function FeaturedFilm() {
  const [seed, setSeed] = useState(Date.now);

  return (
    <div style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
      <Poster className="fm-develop fm-light" size="lg" name="Spring" src={paint(seed)} />
      <Button onClick={() => setSeed(Date.now())}>Another picture</Button>
    </div>
  );
}
```

## Page header: a header that gathers

A page header marked `fm-gathers` stays at the top of what scrolls and, tied to the scroll and never on a timer, gathers itself in: the title shrinks into a bar, the line under it folds away.

**When:** where the page marks it. [See it move](https://finmotion.finstats.no/#/part/page-header); the component is FinUI’s [Page header](../finui/components/page-header.md).

```tsx
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/page-header';
import { RankList } from '@/components/ui/rank-list';

const FILMS = ['Big Buck Bunny', 'Sintel', 'Tears of Steel', 'Cosmos Laundromat', 'Elephants Dream', 'Spring', 'Agent 327', 'Caminandes'];

export function LivingRoom() {
  return (
    <div style={{ height: 360, overflowY: 'auto', padding: '0 16px' }}>
      <PageHeader
        className="fm-gathers"
        title="Living room"
        sub="An invented week on an invented server"
        right={<Button size="sm">Share</Button>}
      />
      <RankList rows={FILMS.map((name, i) => ({ name, value: `${14 - i}h`, note: `${31 - i * 3} plays` }))} />
    </div>
  );
}
```
