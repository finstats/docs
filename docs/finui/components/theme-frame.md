---
title: Theme frame
description: "Draws what it holds in one theme, whatever the page around it is in, or at a phone’s width."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Theme frame

Draws what it holds in one theme, whatever the page around it is in, or at a phone’s width.

[See it live](https://finui.finstats.no/#/theme-frame){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/theme-frame.tsx){ .md-button }

```tsx
import { Button } from '@/components/ui/button';
import { ThemeFrame } from '@/components/ui/theme-frame';

export function BothThemes() {
  return (
    <>
      {(['light', 'dark'] as const).map((scheme) => (
        <ThemeFrame key={scheme} scheme={scheme}>
          <p>Always {scheme}</p>
          <Button variant="primary">Read again</Button>
        </ThemeFrame>
      ))}
    </>
  );
}
```

## Import

```tsx
import { ThemeFrame } from '@/components/ui/theme-frame';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Showing something in a theme the page is not in: examples side by side in light and dark, a look being tried, a screen at 360 px.

**Not for:** A card: a frame has no heading and holds nothing of the page’s own. A frame inside a frame.

**Comes as:** light, dark, the page’s theme, at a phone’s width.

## Props

### `<ThemeFrame>`

What it holds, drawn in one theme whatever the page around it is in. light-`dark()` follows the colour scheme of the element that uses it, so a frame's scheme is all it takes.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `scheme` | `'light' | 'dark' | null` | The theme it is in; without one, the page's own. |
| `phone` | `boolean` | At a phone's width. |

</div>

Everything a `<div>` takes.

## Keyboard and accessibility

A plain box: what it holds keeps its own roles. Colour scheme only, so contrast is the theme’s own.
