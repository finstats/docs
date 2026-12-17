---
title: Avatar group
description: "Shows several people as a row of overlapping faces, as many as fit and how many more."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Avatar group

Shows several people as a row of overlapping faces, as many as fit and how many more.

[See it live](https://finui.finstats.no/#/avatar-group){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/avatar-group.tsx){ .md-button }

```tsx
import { AvatarGroup } from '@/components/ui/avatar-group';
import { Card } from '@/components/ui/card';

const WATCHERS = [{ name: 'alice' }, { name: 'bob' }, { name: 'carol' }, { name: 'dave' }, { name: 'erin' }];

export function WatchedTogether() {
  return (
    <Card title="Film night" sub="Sintel, last Friday" actions={<AvatarGroup people={WATCHERS} max={4} />}>
      <p>{WATCHERS.length} people watched to the end.</p>
    </Card>
  );
}
```

## Import

```tsx
import { AvatarGroup } from '@/components/ui/avatar-group';
```

It comes with the rest of [FinUI](../using.md), and is built with [Avatar](avatar.md).

## When to use it

Who watched together, who follows a show, who is in a room. `max` sets the places; the last says +N when there are more.

**Not for:** A list to read names in ([rank-list](rank-list.md), a table). One person ([avatar](avatar.md)).

**Comes as:** a few, more than fit, small, large.

## Props

One marked * has to be given.

### `<AvatarGroup>`

Several people as a row of overlapping faces, named in words for those who cannot see them.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `people` * | `Person[]` |  | `{ name, src? }[]`. |
| `max` | `number` | `4` | How many places there are; the last says +N when there are more people. |
| `size` | `number` | `28` | The width and height of a face, in px. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

#### `Person`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `src` | `string | null` |  |

</div>

## Keyboard and accessibility

One image named by the people it shows (“alice, bob and 5 more”); the faces themselves are hidden from screen readers.
