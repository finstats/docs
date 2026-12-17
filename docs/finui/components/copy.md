---
title: Copy
description: "Copies a value (an address, a key, a path) and says that it did."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Copy

Copies a value (an address, a key, a path) and says that it did.

[See it live](https://finui.finstats.no/#/copy){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/copy.tsx){ .md-button }

```tsx
import { CopyButton } from '@/components/ui/copy';

const ADDRESS = 'http://192.168.1.10:8096';

export function ServerAddress() {
  return (
    <span className="fui-copy__row">
      <code>{ADDRESS}</code>
      <CopyButton text={ADDRESS} label="Copy the address" />
    </span>
  );
}
```

## Import

```tsx
import { CopyButton } from '@/components/ui/copy';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

Beside a value somebody will paste elsewhere. `fui-copy__row` keeps the value and the button on one line where they fit.

**Not for:** Copying something the reader cannot see. A copy button as the only way to the value: it is also selectable text.

**Comes as:** button, in a row with its value.

## Props

One marked * has to be given.

### `<CopyButton>`

Puts a value on the clipboard and says, for two seconds, that it did.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `text` * | `string` |  | What is copied. |
| `label` | `string` | `'Copy'` | Names the button: "Copy address". |

</div>

## Keyboard and accessibility

The button has an `aria-label`; what happened is said in an `aria-live` note.

**States:** copied (a tick, "Copied"), failed ("select the text instead").
