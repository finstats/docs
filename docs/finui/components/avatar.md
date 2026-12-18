---
title: Avatar
description: "Shows who: a person’s picture in a circle, or their initials."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Avatar

Shows who: a person’s picture in a circle, or their initials.

[See it live](https://finui.finstats.no/#/avatar){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/avatar.tsx){ .md-button }

```tsx
import { Avatar } from '@/components/ui/avatar';
import { PageHeader } from '@/components/ui/page-header';

export function PersonHeader() {
  return (
    <PageHeader
      title="alice"
      sub="Watched 41 hours this month"
      right={<Avatar name="alice" size={56} />}
    />
  );
}
```

## Import

```tsx
import { Avatar } from '@/components/ui/avatar';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Beside a person’s name, in a list, a table or a header, at the size of the text around it.

**Not for:** An avatar as the only name of a person: it is `aria-hidden`, and the name is written beside it.

**Comes as:** any size, picture, initials.

## Props

One marked * has to be given.

### `<Avatar>`

A person's picture in a circle, or their initials. It is decoration: their name is written beside it.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `src` | `string | null` |  | The picture's address; without one, or when it fails to load, the initials. |
| `name` * | `string` |  | Gives the initials. |
| `size` | `number` | `28` | Its width and height, in px. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

`aria-hidden`: decoration beside the name.

**States:** failed → initials.
