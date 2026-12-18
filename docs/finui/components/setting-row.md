---
title: Setting row
description: "Lays out one setting: its name and a line of help on the left, its control on the right."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Setting row

Lays out one setting: its name and a line of help on the left, its control on the right.

[See it live](https://finui.finstats.no/#/setting-row){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/setting-row.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { SettingRow } from '@/components/ui/setting-row';
import { Toggle } from '@/components/ui/toggle';

export function PublicProfileSetting() {
  const [on, setOn] = useState(false);

  return (
    <SettingRow id="public-profile" label="Public profile" help="Anyone with the link sees your totals.">
      <Toggle checked={on} onChange={setOn} aria-labelledby="public-profile-label" aria-describedby="public-profile-help" />
    </SettingRow>
  );
}
```

## Import

```tsx
import { SettingRow } from '@/components/ui/setting-row';
```

It comes with the rest of [FinUI](../using.md), and is built with [Field](field.md).

## When to use it

Every setting. A switch saves itself (Toggle); a number or a text waits for its section’s one Save (`fui-setting-row__rows` on the form, `fui-setting-row__actions` at the bottom right).

**Not for:** Help longer than a line (about 150 characters): what does not fit is a link to the docs. Two controls in one row.

**Comes as:** with a switch, with an input, without help.

## Props

One marked * has to be given.

### `<SettingRow>`

One setting on one line: what it is on the left, its control on the right. On a phone the two stack.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `id` * | `string` | The row's id; its label is `<id>-label` and its help `<id>-help`, for the control to point at. |
| `label` * | `ReactNode` | The setting’s name. |
| `help` | `ReactNode` | At most a line. |
| `labelFor` | `string` | The id of the control, when it is one a `<label>` can name. A switch points at the label itself (`aria-labelledby`). |
| `error` | `ReactNode` | What was wrong, under the row. |
| `children` * | `ReactNode` | The control. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

The label names the control (labelFor, or `aria-labelledby="<id>-label"` on a switch); the help describes it (`aria-describedby="<id>-help"`).

**States:** is-hit (a link landed on it).
