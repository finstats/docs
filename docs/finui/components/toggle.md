---
title: Toggle
description: "Switches something on or off, at once."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Toggle

Switches something on or off, at once.

[See it live](https://finui.finstats.no/#/toggle){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/toggle.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Toggle } from '@/components/ui/toggle';

export function PublicProfileSetting() {
  const [isPublic, setPublic] = useState(false);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Toggle checked={isPublic} onChange={setPublic} aria-labelledby="public-profile" />
      <span id="public-profile">{isPublic ? 'Anyone with the link sees your totals' : 'Only you see your totals'}</span>
    </div>
  );
}
```

## Import

```tsx
import { Toggle } from '@/components/ui/toggle';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

A setting that applies the moment it changes. Labelled by the words beside it.

**Not for:** A choice that waits for Save (a checkbox in a form). Two choices that are not on and off ([segmented](segmented.md)).

**Comes as:** off, on, disabled, inherited (a default someone else set).

## More examples

### When saving fails

A switch acts at once. If the server says no, put it back, and say why.

```tsx
import { useState } from 'react';
import { toast } from '@/components/ui/toast';
import { Toggle } from '@/components/ui/toggle';

/** Stands in for a request to your server, which refuses it. */
const save = (_on: boolean) => Promise.reject(new Error('You may not change this.'));

export function MailSetting() {
  const [on, setOn] = useState(false);

  async function change(next: boolean) {
    setOn(next);
    try {
      await save(next);
    } catch (error) {
      setOn(!next);
      toast({ text: (error as Error).message, tone: 'critical' });
    }
  }

  return <Toggle checked={on} onChange={change} aria-label="Mail me about new titles" />;
}
```

## Props

### `<Toggle>`

A switch for a setting that takes effect at once: no Save button follows it. Name it with `aria-labelledby` or `aria-label`.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `checked` | `boolean` |  | On or off. |
| `defaultChecked` | `boolean` | `false` | Starts on, for a switch that holds its own state. |
| `onChange` | `(checked: boolean) => void` |  | When saving fails, set checked back. |
| `ref` | `Ref<HTMLButtonElement>` |  | The element it draws. |

</div>

Everything a `<button>` takes: `aria-labelledby`, `aria-describedby`, `disabled`, `className`.

## Keyboard and accessibility

A `<button role="switch" aria-checked>`, named by `aria-labelledby` and described by `aria-describedby`. Space and Enter switch it.

**States:** on, off, disabled, focus-visible.
