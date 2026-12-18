---
title: Animated icon
description: "An icon that moves: drawn in, doing what it is about (refresh turns, download drops into its tray, a heart beats) and drawn out again."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Animated icon

An icon that moves: drawn in, doing what it is about (refresh turns, download drops into its tray, a heart beats) and drawn out again.

[See it live](https://finui.finstats.no/#/animated-icon){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/animated-icon.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { AnimatedIcon } from '@/components/ui/animated-icon';
import { Button } from '@/components/ui/button';

export function FavouriteButton() {
  const [loved, setLoved] = useState(false);

  return (
    <Button aria-pressed={loved} onClick={() => setLoved(!loved)}>
      <AnimatedIcon key={String(loved)} name="heart" size={14} play={loved ? 'once' : 'hover'} />
      {loved ? 'A favourite' : 'Add to favourites'}
    </Button>
  );
}
```

## Import

```tsx
import { AnimatedIcon, IconMotion, animateWithin } from '@/components/ui/animated-icon';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

On hover, once, to say a control is alive (`<IconMotion />` does it for every icon in anything pressable); busy, a refresh turning until its answer is in; looped, where something is happening and the icon says what. Every icon has one.

**Not for:** Beside text people read for long: something moving for ever pulls the eye. Several on one screen at once. Anything a spinner says better.

**Comes as:** loop, once on hover, once, busy, any size.

## Props

One marked * has to be given.

### `<AnimatedIcon>`

An icon that moves: drawn in stroke by stroke, doing what it is about, drawn out and again. At rest it is the static icon.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `play` | `'loop' | 'hover' | 'once'` | `'loop'` | (once per hover) | `'once'`. |
| `label` | `string` |  | What it means, for an icon that stands alone; without one it is hidden from screen readers, as `<Icon>` is. |
| `busy` | `boolean` | `false` | Something is under way: an icon that turns (refresh, settings…) keeps turning, pointed at or not, and ends its turn when it is over. |
| `name` * | `IconName` |  | Any icon there is. |
| `size` | `number` |  | Its width and height, in px. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<IconMotion>`

Every `<Icon>` in something pressable, anywhere in the page, moves when it is pointed at. One of it, at the app's root.

### `animateWithin()`

Every icon inside something pressable under `root` moves, once on hover unless told otherwise: the ones there now and the ones that arrive later. An icon among words stays still. Answers a function that stops looking for new ones.

It only adds to what `<Icon>` drew, and adds it again when a render takes it away: a changed className rewrites the whole attribute, and a changed name brings new shapes.

```ts
animateWithin(root: Element, options: { play?: Play } = {}): () => void
```

### Besides

- `animatedSvg(name, css, { size, cycle })`: In animated-icon.svg: the icon, moving, as markup for a .svg of its own. css is the text of animated-icon.css, and only the rules it uses go in
- `node tools/build-icons.mjs <folder>`: Every icon as `<name>`.svg and animated/`<name>`.svg; the site serves them at icons/
- CSS: `--icon-cycle`: How long one cycle takes (the Motion choice of a preset sets it)

## Keyboard and accessibility

`aria-hidden` unless given a label, as a static icon is. Reduced motion and Motion: Off leave the static icon.

**States:** at rest it is the static icon, still with reduced motion, still with Motion: Off (`--icon-cycle` 0s).
