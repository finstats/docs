---
title: Functions
description: Moving anything from script, on the four springs.
---

<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->

# Functions

Moving anything from script, on the same [four springs](springs.md), read from the page: FinUI’s Motion choice and the device’s reduced motion reach a script exactly as they reach a stylesheet. They need no React. In a React app they come from `@/components/motion/motion`; elsewhere from `finmotion/lib/motion`. In a component, a [hook](react/use-play.md) or a [piece](react/motion.md) does the same and stops by itself when the component goes.

```ts
import { deal, flip, play } from '@/components/motion/motion';

// One element, on one of the springs. It answers the Animation.
play(card, [{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], 'drift');

// A list dealt in, one after another.
deal(list.children);

// A change of places, and each goes from where it was to where it is.
flip(list.children, () => list.append(list.firstElementChild!));
```

## The whole of FinMotion, without React

```ts
motion(root: HTMLElement = document.body, options: MotionOptions = {}): Stop
```

Moves the FinUI components under `root` (the page by default) that `parts` are for: the ones there now and the ones drawn later, at the pace FinUI's Motion choice sets, and none of them under reduced motion. Answers `stop()`.

## One by one

### `play()`

```ts
play(el: Element, frames: Keyframe[], name: SpringName = 'settle', options: PlayOptions = {}): Animation
```

Plays keyframes on `el` on a spring and answers the Animation. Still, it is a jump to the last frame. Play an element once it is in the page: one not yet placed has no style to read its spring from.

#### `PlayOptions`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `leaving` | `boolean` | On its way out: a third of the spring, speeding up. |

</div>

### `deal()`

```ts
deal(els: Iterable<Element>, options: DealOptions = {}): Animation[]
```

Deals `els` in one after another, like cards onto a table: each rises a little and arrives on `name`.

#### `DealOptions`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` | `'settle' | 'snap' | 'drift' | 'glide'` | The spring it moves on. |
| `every` | `number` | The time between one and the next, in ms: a little of the spring, unless said. |
| `rise` | `number` | How far below its place each starts, in px. |

</div>

### `flip()`

```ts
flip(els: Iterable<Element>, change: () => void, name: SpringName = 'settle'): Animation[]
```

Moves `els` from where they are to where `change()` puts them (First, Last, Invert, Play): a list re-sorted, a row making room. What `change()` adds is left to appear; what it removes is not followed. React draws a change later than it is asked for, so there it is `flip(els, () => flushSync(() => setOrder(next)))`, or `<Flip>`.

### `noted()`

```ts
noted(els: Iterable<Element>, name: SpringName = 'settle'): () => Animation[]
```

The first half of a FLIP: notes where `els` stand now, and answers a function that, called once they have moved (a list sorted, a row taken out), plays each from where it was to where it is, on `name`.

### `rearranged()`

```ts
rearranged(parent: HTMLElement, options: RearrangedOptions = {}): Stop
```

Moves `parent`'s children whenever whoever draws them (React, say) puts them in other places: each goes from where it was, on its spring. The page tells of a change once it is done, so where each child stands is noted after every change and every time the list is resized, as its place in the list, which neither scrolling nor a movement in flight changes.

#### `RearrangedOptions`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` | `'settle' | 'snap' | 'drift' | 'glide'` | The spring it moves on. |
| `most` | `number` | The most children moved rather than jumped. |
| `order` | `boolean` | Move them only when their order changed, and not when one came or went. |

</div>

### `whenSeen()`

```ts
whenSeen(el: Element, enter: () => Stop | void): Stop
```

Runs `enter()` once, the first time `el` comes into view (a chart drawing itself, a number rolling up), and never when nothing should move. A page that draws something far below is not spent on an entrance nobody saw. What is in view already enters at once, before it is painted whole. Answers a function that stops waiting, or what `enter` started if it answered how.

### `pen()`

```ts
pen(path: SVGElement, name: SpringName = 'glide', options: PlayOptions = {}): Animation
```

Draws `path` (in the page) in from its start, as a pen would, on `name`.

### `follower()`

```ts
follower<V extends Record<string, number>>(start: V, apply: (values: V) => void, name: SpringName = 'settle'): Follower<V>
```

Values that chase a target on a spring, stepped every frame: a new target bends the movement in flight rather than waiting for an animation to end, which is what a pointer needs. `apply(values)` paints; it is called on every frame.

### `ended()`

```ts
ended(a: Animation): Promise<void>
```

Resolves when `a` has finished or been cancelled, or after its time and a little more: an animation that never runs (a hidden tab) still lets what waits on it go on.

### `settle()`

```ts
settle(el: Element): void
```

Every animation under `el` cancelled, so a replay starts from rest rather than on top of one in flight.

### `spring()`

```ts
spring(name: SpringName = 'settle', el: Element = document.documentElement, { leaving = false } = {}): Timing
```

The spring `name` as it stands for `el` (a preset may be scoped to part of a page). An element not yet in the page has no style to read (it would read as still), so the page's own springs stand in for it.

### `paceOf()`

```ts
paceOf(ease: string): number
```

What FinUI's Motion choice says, as a pace for every spring: its `--ease` against the 150 ms FinUI ships with (Quick is quicker, Slow slower, Off 0). Under no FinUI at all, FinMotion keeps its own pace, 1.

### `pace()`

```ts
pace(root: HTMLElement = document.documentElement): void
```

Sets the page's pace from FinUI's `--ease`: every spring's time is multiplied by it (springs.css).

### `timing()`

```ts
timing(style: Pick<CSSStyleDeclaration, 'getPropertyValue'>, name: SpringName, { reduced = false, leaving = false } = {}): Timing
```

A spring's timing as `style` (a computed style) gives it. Still (duration 0) when the preset's Motion is Off or the device asks for reduced motion. `leaving`: the same spring for something on its way out.

### `onPace()`

```ts
onPace(changed: () => void): Stop
```

Calls `changed` whenever a spring's time may have: the pace was set again, or the device's reduced motion changed.

### `gap()`

```ts
gap(name: SpringName = 'snap', el?: Element): number
```

The time between one thing and the next of a row arriving one after another, on `name`.

### `still()`

```ts
still(el?: Element): boolean
```

Nothing should move: reduced motion, or Motion: Off.
