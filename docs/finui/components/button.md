---
title: Button
description: "A control that does something when pressed, or a link that looks like one."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Button

A control that does something when pressed, or a link that looks like one.

[See it live](https://finui.finstats.no/#/button){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/button.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function SaveChangesButton() {
  const [saved, setSaved] = useState(false);

  return (
    <Button variant="primary" size="lg" onClick={() => setSaved(true)}>
      {saved ? 'Saved' : 'Save changes'}
    </Button>
  );
}
```

## Import

```tsx
import { Button } from '@/components/ui/button';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Spinner](spinner.md) and [Animated icon](animated-icon.md).

## When to use it

Primary for the one action a view is for, and at most one of it. Default for the rest, ghost where buttons stand in a row or beside content, danger only for what cannot be undone. A link that leads somewhere is a link (`href`), even when it looks like a button.

**Not for:** A button that only navigates (use href). A row of primary buttons. An icon button without `aria-label`: the icon is hidden from screen readers, so the label is its only name.

**Comes as:** default, primary, ghost, danger, icon, size sm, size lg, tone danger, block.

## More examples

### Variants

Primary for the one action a view is for, the default for the rest, ghost where buttons stand in a row, danger for what cannot be undone.

```tsx
import { Button } from '@/components/ui/button';

export function BackupActions() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button variant="primary">Make a backup</Button>
      <Button>Download</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete the backup</Button>
    </div>
  );
}
```

### Sizes

Small beside a card's title or in a table, large for the one thing a page asks for.

```tsx
import { Button } from '@/components/ui/button';

export function ThreeSizes() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Button size="sm">Small</Button>
      <Button>Regular</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
```

### With an icon, or an icon alone

An icon is hidden from screen readers, so a button that is only an icon needs an `aria-label`.

```tsx
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

export function LibraryTools() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Button><Icon name="plus" size={14} /> Add a library</Button>
      <Button variant="icon" aria-label="Search the library"><Icon name="search" size={18} /></Button>
    </div>
  );
}
```

### As a link

What leads somewhere is a link: with `href` a button is an `<a>`, and opens in a new tab as any other does.

```tsx
import { Button } from '@/components/ui/button';

export function ReadTheGuide() {
  return <Button variant="primary" href="/guide">Read the guide</Button>;
}
```

### Busy

While what it started is under way, it cannot be pressed again, and says so. `busy` alone says "Working…".

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';

/** Stands in for a request to your server. */
const backUp = () => new Promise((done) => setTimeout(done, 2000));

export function BackUpNow() {
  const [busy, setBusy] = useState(false);

  async function start() {
    setBusy(true);
    await backUp();
    setBusy(false);
  }

  return <Button busy={busy && 'Backing up…'} onClick={start}>Back up now</Button>;
}
```

## Props

### `<Button>`

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default' | 'primary' | 'ghost' | 'danger' | 'icon'` | `'default'` | Primary for the one thing a view is for, ghost for the quiet ones, danger for what cannot be undone, icon for an icon alone. |
| `size` | `'sm' | 'md' | 'lg'` | `'md'` | Small in a row or beside a title, large for the one thing a page is for. |
| `tone` | `'danger'` |  | Red words on a default or a ghost button. |
| `block` | `boolean` |  | The whole width of its container. |
| `disabled` | `boolean` |  | Shown, and cannot be used. |
| `busy` | `boolean | string` |  | Something it started is under way: it cannot be pressed again, and says so (`true` says "Working…"). |
| `children` | `ReactNode` |  | What is in it. |
| `href` | `string` |  | Makes it a link. |
| `as` | `'button' | 'label'` |  | A file picker's label. |
| `ref` | `Ref<HTMLButtonElement> | Ref<HTMLLabelElement> | Ref<HTMLAnchorElement>` |  | The element it draws. |

</div>

Everything a `<button>`, an `<a>` or a `<label>` takes: `type`, `onClick`, `aria-*`, `title`, `className`.

## Keyboard and accessibility

A native `<button>` (`type="button"` unless given) or `<a>`, so Enter and Space work and it is in the tab order. The focus ring is base.css’ :focus-visible. An icon button carries `aria-label`.

**States:** hover, focus-visible, disabled (a native button), `aria-disabled` (ghost and icon: shown, not pressable), busy.
