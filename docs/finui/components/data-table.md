---
title: Data table
description: "Makes a table readable and sortable: a scroll box, sort buttons in every header, a filter as you type."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Data table

Makes a table readable and sortable: a scroll box, sort buttons in every header, a filter as you type.

[See it live](https://finui.finstats.no/#/data-table){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/data-table.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { DataTable } from '@/components/ui/data-table';

const FILMS = [
  { id: 1, title: 'Big Buck Bunny', year: 2008, plays: 1204, size: '4.1 GB' },
  { id: 2, title: 'Sintel', year: 2010, plays: 96, size: '850 MB' },
  { id: 3, title: 'Tears of Steel', year: 2012, plays: 15, size: '12 GB' },
  { id: 4, title: 'Cosmos Laundromat', year: 2015, plays: 41, size: '310 MB' },
];

export function FilmsTable({ withSize = true }: { withSize?: boolean }) {
  const [opened, setOpened] = useState('');

  return (
    <>
      <DataTable
        rows={FILMS}
        rowKey={(film) => film.id}
        columns={[
          { key: 'title', header: 'Title', rowHeader: true, cell: (film) => film.title },
          { key: 'year', header: 'Year', cell: (film) => film.year },
          { key: 'plays', header: 'Plays', align: 'right', cell: (film) => film.plays.toLocaleString('en') },
          // Sorted by what it says: 850 MB comes before 4.1 GB.
          withSize && { key: 'size', header: 'Size', align: 'right', cell: (film) => film.size },
        ]}
        filter
        label="Find a film"
        onRowClick={(film) => setOpened(film.title)}
      />
      <p aria-live="polite">{opened ? `Opened ${opened}.` : 'Press a film to open it.'}</p>
    </>
  );
}
```

## Import

```tsx
import {
  DataTable, PlainTable, ChartTable, SortableTable,
} from '@/components/ui/data-table';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Card](card.md) and [Field](field.md).

## When to use it

Every table. `DataTable` for a long one (a filter box from ten rows), `PlainTable` without one, `ChartTable` as a chart’s twin, `SortableTable` for the table alone. A paginated list passes server: it is sorted on the server, never in the browser.

**Not for:** A table for a layout. Sorting a paginated list in the browser (it would only shuffle the page on screen).

**Comes as:** with a filter, plain, chart twin, server-sorted, hover, dense.

## More examples

### What a column sorts by

By the meaning of what its cells say: 850 MB comes before 4.1 GB, and 3d 2h after 52m. Give `value` where the cell says something else than it should sort by, `sort` for the way the first press goes, and `sort: false` for a column nobody sorts.

```tsx
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';

const BACKUPS = [
  { name: 'Friday night', made: Date.UTC(2026, 9, 2, 3), size: '850 MB' },
  { name: 'Before the update', made: Date.UTC(2026, 8, 28, 19), size: '1.1 GB' },
  { name: 'Saturday night', made: Date.UTC(2026, 9, 3, 3), size: '862 MB' },
];
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

export function BackupsTable() {
  return (
    <DataTable
      rows={BACKUPS}
      rowKey={(backup) => backup.made}
      columns={[
        { key: 'name', header: 'Backup', rowHeader: true, cell: (backup) => backup.name },
        { key: 'made', header: 'Made', cell: (backup) => day.format(backup.made), value: (backup) => backup.made, sort: 'desc' },
        { key: 'size', header: 'Size', align: 'right', cell: (backup) => backup.size },
        { key: 'restore', header: 'Restore', sort: false, cell: () => <Button size="sm">Restore</Button> },
      ]}
    />
  );
}
```

### A row that stays on top

However the rest are sorted.

```tsx
import { PlainTable } from '@/components/ui/data-table';

const PEOPLE = [
  { name: 'Everyone', plays: 128 },
  { name: 'alice', plays: 61 },
  { name: 'bob', plays: 40 },
  { name: 'carol', plays: 27 },
];

export function PlaysByPerson() {
  return (
    <PlainTable
      rows={PEOPLE}
      rowKey={(person) => person.name}
      pinned={(person) => person.name === 'Everyone'}
      columns={[
        { key: 'name', header: 'Person', rowHeader: true, cell: (person) => person.name },
        { key: 'plays', header: 'Plays', align: 'right', cell: (person) => person.plays },
      ]}
    />
  );
}
```

### Sorted by the server

A list that comes a page at a time cannot be sorted in the browser: it would only shuffle the page on screen. With `server`, a press on a header asks for another order instead.

```tsx
import { useEffect, useState } from 'react';
import { DataTable, type SortDir } from '@/components/ui/data-table';

interface Play {
  id: number;
  title: string;
  who: string;
  minutes: number;
}

/** Stands in for GET /api/plays?sort=…&dir=…, which sorts every play there is and answers the first page. */
async function fetchPlays(key: string, dir: SortDir): Promise<Play[]> {
  const plays: Play[] = [
    { id: 1, title: 'Sintel', who: 'alice', minutes: 15 },
    { id: 2, title: 'Spring', who: 'bob', minutes: 8 },
    { id: 3, title: 'Tears of Steel', who: 'carol', minutes: 12 },
  ];
  const by = key as keyof Play;
  const sorted = plays.toSorted((a, b) => (a[by] < b[by] ? -1 : 1));
  return dir === 'asc' ? sorted : sorted.reverse();
}

export function PlaysTable() {
  const [plays, setPlays] = useState<Play[]>([]);
  const [order, setOrder] = useState<{ key: string; dir: SortDir }>({ key: 'minutes', dir: 'desc' });

  useEffect(() => {
    let current = true;
    fetchPlays(order.key, order.dir).then((rows) => {
      if (current) setPlays(rows);
    });
    return () => {
      current = false;
    };
  }, [order]);

  return (
    <DataTable
      rows={plays}
      rowKey={(play) => play.id}
      server={{ ...order, onSort: (key, dir) => setOrder({ key, dir: dir || 'asc' }) }}
      columns={[
        { key: 'title', header: 'Title', rowHeader: true, cell: (play) => play.title },
        { key: 'who', header: 'Who', cell: (play) => play.who },
        { key: 'minutes', header: 'Minutes', align: 'right', cell: (play) => play.minutes },
      ]}
    />
  );
}
```

## Props

One marked * has to be given.

### `<DataTable>`

A table in its scroll box, sortable, with a quick row filter above it once it is long enough to need one.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `filter` | `boolean | 'auto'` | `'auto'` | A field that filters the rows as you type: `'auto'` shows it from ten rows. A table its server sorts has none. |
| `label` | `string` |  | What the filter says of itself: "Filter rows". |
| `rows` * | `readonly Row[]` |  | The data, one entry a row. |
| `columns` * | `readonly (Column<Row> | false | null | undefined)[]` |  | One entry a column; `false`, `null` and `undefined` are left out, so a column can depend on something: `isAdmin && { key: 'ip', … }`. |
| `rowKey` * | `(row: Row, index: number) => (string | number)` |  | What tells a row from the others, whatever the order. |
| `onRowClick` | `(row: Row, event: RowEvent) => void` |  | A press on the row, by mouse or by Enter or Space. A press on a link or a control inside it is that control's own. |
| `rowProps` | `(row: Row) => WithData<HTMLAttributes<HTMLTableRowElement>>` |  | More for one row: a class, a label, data. |
| `pinned` | `(row: Row) => boolean` |  | Rows that stay on top however the rest are sorted. |
| `heading` | `(row: Row) => ReactNode` |  | For a row that is one cell across the whole table (a group's name), that cell; null for an ordinary row. The rows under a heading are sorted among themselves. |
| `server` | `ServerSort` |  | The server sorts: what it was asked for, and how to ask for something else. |
| `footer` | `ReactNode` |  | The rows of a `<tfoot>`. |
| `dense` | `boolean` |  | Tighter rows. |
| `hover` | `boolean` |  | Rows light up under the pointer, as ones that can be pressed do anyway. |
| `unstyled` | `boolean` |  | None of FinUI's look: only `className`. |
| `empty` | `ReactNode` |  | Instead of the table, when there are no rows. |
| `scrollClassName` | `string` |  | On the box the table scrolls in. |

</div>

Everything a `<table>` takes: `className`, `id`, `aria-label`.

#### `Column<Row>`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | Its name among the columns, and what a server is asked to sort by. |
| `header` * | `ReactNode` | Its heading. An empty one is not a sort button; a heading only for screen readers is a `<span className="sr-only">`. |
| `cell` * | `(row: Row) => ReactNode` | What the cell shows. |
| `value` | `(row: Row) => string | number | null | undefined` | What a row is sorted by here. Without it the column sorts by the meaning of what its cells say: "3d 2h", "1.4 GB", "42%", "1,204", a `<time>`, a switch. Nothing (null or '') goes last either way. |
| `sort` | `'asc' | 'desc' | false` | The way the first press sorts, where the column's own (numbers largest first, words A to Z) is not it; false for a column nobody sorts by. |
| `align` | `'right'` | Numbers stand on the right, header and all. |
| `rowHeader` | `boolean` | The column names the row: its cells are `<th scope="row">`. |
| `className` | `string` | On its cells. The header has `headerProps`. |
| `cellProps` | `(row: Row) => WithData<TdHTMLAttributes<HTMLTableCellElement>>` | More for one row's cell: a title, a colour. |
| `headerProps` | `WithData<ThHTMLAttributes<HTMLTableCellElement>>` | More attributes of one row’s cell; of the header. |

</div>

#### `ServerSort`

The order a server was asked for, '' when none, and what a press on a header asks it for next.

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | What tells it from the others. |
| `dir` * | `'asc' | 'desc' | ''` | The way it is sorted now; `empty` for not at all. |
| `onSort` * | `(key: string, dir: 'asc' | 'desc' | '') => void` | Asked for another order: load the rows in it. |

</div>

```ts
type WithData<Attributes> = Attributes & { [data: `data-${string}`]: string | number | undefined };
type RowEvent = MouseEvent<HTMLTableRowElement> | KeyboardEvent<HTMLTableRowElement>;
```

### `<PlainTable>`

Sortable, without the row filter: short lists, and tables that already have a search of their own.

It takes the props of `<DataTable>`, but for `filter` and `label`.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<ChartTable>`

The "Table" view of a chart.

It takes the props of `<DataTable>`, but for `filter` and `label`.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<SortableTable>`

The table alone, with its sort buttons and no box to scroll in: a list of bars, say.

It takes the props of `<DataTable>`, but for `filter`, `label`, `empty` and `scrollClassName`.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### Besides

- `textValue(text)`: What a cell’s text is worth as a number, or null

## Keyboard and accessibility

Headers are buttons with `aria-sort` on the th; a row that can be pressed is in the tab order and answers Enter and Space. Values sort by meaning (3d 2h, 1.4 GB, 42%, dates), and numbers are read as `num()` prints them, whatever the browser’s language.

**States:** sorted up, sorted down, unsorted (a third press), nothing matches the filter.
