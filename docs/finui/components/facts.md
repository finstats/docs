---
title: Facts
description: "Lists label and value pairs about one thing, in a grid that wraps."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Facts

Lists label and value pairs about one thing, in a grid that wraps.

[See it live](https://finui.finstats.no/#/facts){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/facts.tsx){ .md-button }

```tsx
import { Fact, Facts } from '@/components/ui/facts';

export function FileFacts() {
  return (
    <Facts>
      <Fact label="Resolution">1080p HEVC</Fact>
      <Fact label="Size" mono>4.1 GB</Fact>
      <Fact label="Subtitles" />
      <Fact label="Path" wide mono>/media/films/Sintel (2010)/Sintel.mkv</Fact>
    </Facts>
  );
}
```

## Import

```tsx
import { Facts, Fact } from '@/components/ui/facts';
```

It comes with the rest of [FinUI](../using.md), and is built with [Field](field.md).

## When to use it

The details of one title, play, server or file. `wide` for a long value (a path) that needs the whole row; `mono` for a number or an address.

**Not for:** A table of many rows of the same shape ([`DataTable`](data-table.md)). Prose.

**Comes as:** grid, wide item, mono value, missing value (–).

## Props

One marked * has to be given.

### `<Facts>`

A few things about one thing, label over value, in a grid: what a file is, where it lives, how big.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<Fact>`

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `label` * | `ReactNode` | What it is. |
| `wide` | `boolean` | The whole row, for a long value: a file path squeezed into one cell breaks onto a line every few characters. |
| `mono` | `boolean` | The value in the mono face: a number, an address. |
| `children` | `ReactNode` | The value; a dash when it is not known. |

</div>

## Keyboard and accessibility

A `<dl>` of `<dt>` and `<dd>`, read as term and description.
