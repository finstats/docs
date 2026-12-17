---
title: Badge
description: "A small label that says something about what it sits beside: a state, a count, how something went."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Badge

A small label that says something about what it sits beside: a state, a count, how something went.

[See it live](https://finui.finstats.no/#/badge){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/badge.tsx){ .md-button }

```tsx
import { Badge, Status } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export function ServerCard() {
  return (
    <Card title={<>Home server <Badge live>2 streams</Badge></>} actions={<Status tone="good">Connected</Status>}>
      <p>alice is watching Sintel, bob Big Buck Bunny.</p>
    </Card>
  );
}
```

## Import

```tsx
import { Badge, Status } from '@/components/ui/badge';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

A pill for a state (Direct play, Live, Paused). A Status for how something went (Connected, Failed), in the tone that says so. A count beside a heading.

**Not for:** A badge that does something when pressed (a chip, or a button). Colour as the only signal: a status always has its icon and words.

**Comes as:** pill, pill with a dot, live (the dot breathes), paused, count, status: good, warning, critical, info, status line (wraps), outlined status.

## More examples

### How something went

A `Status` says it in words with an icon, never by its colour alone.

```tsx
import { Badge, Status } from '@/components/ui/badge';

export function EveryTone() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Status tone="good">Connected</Status>
      <Status tone="warning">Slow to answer</Status>
      <Status tone="critical">Failed</Status>
      <Badge paused>Paused</Badge>
      <Badge dot>Direct play</Badge>
    </div>
  );
}
```

## Props

### `<Badge>`

A small label beside something: a state, or a count. It says; it is never pressed.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `dot` | `boolean` | A dot before the words. |
| `live` | `boolean` | Happening now: its dot breathes. |
| `paused` | `boolean` | Held. |
| `count` | `boolean` | A count beside a heading. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<Status>`

How something went: an icon and a few words, coloured by tone.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tone` | `keyof typeof TONE_ICON` | `'info'` | How it went: it picks the colour and the icon. |
| `icon` | `IconName` |  | Another icon than the tone's own. |
| `line` | `boolean` |  | A sentence rather than a label: it wraps. |
| `outlined` | `boolean` |  | In an outline of its own. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

Plain text with an icon hidden from screen readers; the words carry the meaning in every tone.

**States:** live respects prefers-reduced-motion.
