---
title: Theme switch
description: "Chooses the theme: light, the device’s, or dark."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Theme switch

Chooses the theme: light, the device’s, or dark.

[See it live](https://finui.finstats.no/#/theme-switch){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/theme-switch.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { ThemeSwitch, type Theme } from '@/components/ui/theme-switch';

const SCHEMES = { light: 'light', device: 'light dark', dark: 'dark' } as const;

export function ThemedCard() {
  const [theme, setTheme] = useState<Theme>('device');

  // On the whole page, set colorScheme on document.documentElement instead.
  return (
    <div style={{ colorScheme: SCHEMES[theme], padding: 16, background: 'var(--bg-2)', color: 'var(--text)' }}>
      <ThemeSwitch value={theme} onChange={setTheme} />
      <p>Every colour follows the theme.</p>
    </div>
  );
}
```

## Import

```tsx
import { ThemeSwitch } from '@/components/ui/theme-switch';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Once, where the app keeps its own controls (the sidebar). `onChange` stores the choice; the app applies it.

**Not for:** Two of them on a page. A theme switch inside a theme frame of the gallery: it changes the whole page.

**Comes as:** light, device, dark.

## Props

### `<ThemeSwitch>`

Light · Device · Dark as one switch with three stops: a click on a third of it, a drag of the knob or the arrow keys pick one, and the knob carries the icon of what is chosen. A slider to assistive technology: "Theme: Dark".

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `'light' | 'device' | 'dark'` |  | Its value. |
| `defaultValue` | `'light' | 'device' | 'dark'` | `'device'` | The theme to begin with, for a switch that holds its own state. |
| `onChange` | `(theme: ('light' | 'device' | 'dark')) => void` |  | Which theme is kept, and where, is the app's: it is told the choice, and applies it. |

</div>

## Keyboard and accessibility

`role="slider"` with `aria-valuetext` ("Dark"); arrows, Home and End move it; it is in the tab order.

**States:** dragging, a new icon moves in (not with reduced motion).
