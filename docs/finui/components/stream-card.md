---
title: Stream card
description: "Shows one stream as it plays: what and how it plays, where from, how far it has got and who is watching."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Stream card

Shows one stream as it plays: what and how it plays, where from, how far it has got and who is watching.

[See it live](https://finui.finstats.no/#/stream-card){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/stream-card.tsx){ .md-button }

```tsx
import { Poster } from '@/components/ui/poster';
import { StreamCard } from '@/components/ui/stream-card';
import { Tile } from '@/components/ui/tile-stat';

export function PlayingNow() {
  return (
    <StreamCard
      title="Sintel"
      href="#/films/sintel"
      sub="2010"
      subIcon="film"
      who="alice"
      poster={<Poster name="Sintel" size="grid" />}
      tile={<Tile icon="tv" tone="accent" size={32} />}
      facts={[
        [['Player', 'Living room TV'], ['Stream', 'Direct play']],
        [['Bandwidth', '8.8 Mbps']],
      ]}
      eta="Ends at 21:40"
      time="6:12 / 14:48"
      progress={0.42}
    />
  );
}
```

## Import

```tsx
import { StreamCard, StreamCards } from '@/components/ui/stream-card';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Poster](poster.md).

## When to use it

What is playing now on a server, a card per stream, each one’s clock moved by its page.

**Not for:** A play that has ended (a row of history). A title that is not playing ([media-card](media-card.md)).

**Comes as:** with art behind it, a conversion ahead of the position, paused.

## Props

One marked * has to be given.

### `<StreamCard>`

One stream as it plays: what plays it and how over its art, how far it has got, the title and who is watching.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` * | `ReactNode` |  | What is playing, and where its title leads. |
| `href` | `string | null` |  | Makes the title a link. |
| `sub` | `ReactNode` |  | A second line under the title, and the icon before it. |
| `subIcon` | `IconName` |  | A second line, and the icon before it. |
| `who` | `ReactNode` |  | Who is watching. |
| `paused` | `boolean` |  | A pause sign rather than a play sign. |
| `poster` | `ReactNode` |  | A `<Poster>`. |
| `art` | `string | null` |  | The address of a picture drawn dimmed behind the details. |
| `tile` | `ReactNode` |  | What stands in the corner: the tile of the app that plays it. |
| `facts` | `StreamFact[][]` | `[]` | What plays it and how, where from: groups of facts, a gap between the groups. |
| `eta` | `ReactNode` |  | When it ends: "ETA: 21:40". |
| `time` | `ReactNode` |  | The position in words: "45:58 / 1:45:00". |
| `progress` | `number` | `0` | How far it has got, from 0 to 1, and how far ahead a conversion is. |
| `buffer` | `number | null` |  | From 0 to 1: how far it has got, and how far ahead a conversion is. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

```ts
type StreamFact = [label: ReactNode, value: ReactNode] | null | false;
```

### `<StreamCards>`

A grid of stream cards.

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

An article; the details are a description list, the bar a progressbar with its value.

**States:** playing (a play sign), paused (a pause sign).
