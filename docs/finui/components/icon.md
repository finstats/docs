---
title: Icon
description: "Draws one of FinUI’s icons, inline, in the colour of the text around it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Icon

Draws one of FinUI’s icons, inline, in the colour of the text around it.

[See it live](https://finui.finstats.no/#/icon){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/icon.tsx){ .md-button }

```tsx
import { Icon } from '@/components/ui/icon';

const FACTS = [
  { icon: 'film', text: '214 films' },
  { icon: 'tv', text: '38 shows' },
  { icon: 'clock', text: '1,120 hours watched' },
] as const;

export function LibraryFacts() {
  return (
    <ul>
      {FACTS.map(({ icon, text }) => (
        <li key={text}><Icon name={icon} size={14} /> {text}</li>
      ))}
    </ul>
  );
}
```

## Import

```tsx
import { Icon } from '@/components/ui/icon';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Before the words of a button, a link or a heading, at about their size. Alone in a button that has an `aria-label`.

**Not for:** An icon as the only thing that says something: it is hidden from screen readers. One that moves ([animated-icon](animated-icon.md)).

**Comes as:** any of the icons, any size.

## More examples

### An icon FinUI does not have

The icons are yours to add to: one more line in `finui/lib/icons.ts`, drawn in a 24 by 24 box, and TypeScript knows its name. An SVG of your own in the text's colour sits beside them just as well.

```tsx
import { Button } from '@/components/ui/button';

export function RecordButton() {
  return (
    <Button>
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <circle cx={12} cy={12} r={9} />
        <circle cx={12} cy={12} r={3} />
      </svg>
      Record
    </Button>
  );
}
```

## Props

One marked * has to be given.

### `<Icon>`

An inline icon in the text's colour. It is hidden from screen readers: what stands beside it, or its control's `aria-label`, is the name.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` * | `IconName` |  | Which icon; TypeScript lists them. |
| `size` | `number` | `16` | Its width and height, in px. |

</div>

Everything an `<svg>` takes: `className`, `style`, `strokeWidth`.

### Besides

- `iconSvg(name, size)`: The icon as markup for a file of its own (lib/icons)

## Keyboard and accessibility

`aria-hidden="true"`: the text beside it, or its control’s `aria-label`, carries the name.
