---
title: Otp
description: "Takes a one-time code in a row of boxes, a character each, and hands it over when the last fills."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Otp

Takes a one-time code in a row of boxes, a character each, and hands it over when the last fills.

[See it live](https://finui.finstats.no/#/otp){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/otp.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Otp } from '@/components/ui/otp';

export function PairTelevision() {
  const [tries, setTries] = useState(0);
  const [paired, setPaired] = useState(false);

  function check(code: string) {
    if (code === '123456') setPaired(true);
    else setTries(tries + 1);
  }

  if (paired) return <p>The television is paired.</p>;
  return (
    <div>
      {/* Another key is another, empty, code. */}
      <Otp key={tries} label="Pairing code" grouped onComplete={check} />
      <p role="status">{tries ? 'That is not the code. Try 123456.' : 'Type the code the television shows.'}</p>
    </div>
  );
}
```

## Import

```tsx
import { Otp } from '@/components/ui/otp';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

A second step of signing in, a code from an e-mail, a pairing code shown on a television. Pasting the whole code works from any box.

**Not for:** A password or anything longer than a dozen characters (a field). A code somebody must not see (a password field).

**Comes as:** four or six, digits, or letters too, grouped in two halves.

## Props

### `<Otp>`

A one-time code, a character a box: typing moves on, Backspace moves back, and a pasted code fills from where it went in.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | `'Code'` | What the code is: the group's name, and each box's. |
| `length` | `number` | `6` | How many boxes; 6 unless told. |
| `onComplete` | `(code: string) => void` |  | The last box was filled. |
| `letters` | `boolean` | `false` | Takes letters too. |
| `grouped` | `boolean` | `false` | Splits the row in two. |

</div>

## Keyboard and accessibility

A group named by its label; each box is an input named "Code, 2 of 6"; the first says `autocomplete="one-time-code"`, so a phone offers the code it was sent.

**States:** typing, complete.
