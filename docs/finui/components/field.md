---
title: Field
description: "A labelled place to type, with help beneath it and an error that says what was wrong."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Field

A labelled place to type, with help beneath it and an error that says what was wrong.

[See it live](https://finui.finstats.no/#/field){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/field.tsx){ .md-button }

```tsx
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/field';

export function ServerAddressForm() {
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  function connect(event: FormEvent) {
    event.preventDefault();
    const valid = /^https?:\/\/\S+$/.test(address);
    setError(valid ? '' : 'That is not an address: it needs http:// or https://');
  }

  return (
    <form onSubmit={connect} style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <FormField
        id="server-address"
        label="Address"
        placeholder="http://192.168.1.10:8096"
        help="Where your media server answers."
        inputMode="url"
        error={error}
        value={address}
        onChange={(event) => setAddress(event.target.value)}
      />
      <Button type="submit" variant="primary">Connect</Button>
    </form>
  );
}
```

## Import

```tsx
import { FormField, TextArea, InlineError } from '@/components/ui/field';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

`FormField` for a labelled text input in a form; `fui-field__input` on any input, select or textarea; `fui-field__search` with an icon for a filter; `fui-field__check` for a checkbox and its words; `fui-field__help` for one line of help.

**Not for:** A placeholder instead of a label. An error that only turns the border red: an `InlineError` says it in words, and is announced.

**Comes as:** text, number (`fui-field__input--num`), search, several lines (`TextArea`, with a count), invalid, checkbox.

## More examples

### Several lines

With `maxLength` it counts what is left to write.

```tsx
import { useState } from 'react';
import { TextArea } from '@/components/ui/field';

export function NoteField() {
  const [note, setNote] = useState('');

  return (
    <TextArea
      id="note"
      label="A note on this play"
      help="Only you see it."
      maxLength={200}
      value={note}
      onChange={(event) => setNote(event.target.value)}
    />
  );
}
```

### On an input of your own

A select, a search box or a number wears the same look by its class, with a label of your own.

```tsx
import { Icon } from '@/components/ui/icon';

export function LibraryFilter() {
  return (
    <>
      <label className="fui-field__search">
        <Icon name="search" size={14} />
        <input className="fui-field__input fui-field__input--search" type="search" placeholder="Find a film" aria-label="Find a film" />
      </label>
      <select className="fui-field__input" aria-label="Sort by" defaultValue="added">
        <option value="added">Newest first</option>
        <option value="name">By name</option>
      </select>
    </>
  );
}
```

## Props

One marked * has to be given.

### `<FormField>`

A labelled input with its help and its error. Everything else goes to the `<input>`, so its onChange is a plain input's.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `id` * | `string` | The input’s id, and its name unless told otherwise. |
| `label` * | `ReactNode` | What it is for. |
| `help` | `ReactNode` | What to type, under the input. |
| `error` | `ReactNode` | What was wrong with what was typed. Nothing, or an empty string, is no error. |
| `ref` | `Ref<HTMLInputElement>` | The element it draws. |

</div>

Everything an `<input>` takes: `value`, onChange (the event), `type`, `autoComplete`, `placeholder`, `inputMode`, `ref`.

### `<TextArea>`

Several lines, with a count under them when they have a `maxLength`.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `id` * | `string` |  |
| `label` * | `ReactNode` | What it is for. |
| `help` | `ReactNode` | A line under it. |
| `ref` | `Ref<HTMLTextAreaElement>` | The element it draws. |

</div>

Everything a `<textarea>` takes.

### `<InlineError>`

What was wrong, in words, announced as it appears.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `id` | `string` | For the input’s `aria-describedby`. |
| `children` * | `ReactNode` | What was wrong. |

</div>

## Keyboard and accessibility

The label is a `<label for>`; `help` and error are tied to the input with `aria-describedby`; the error is `role="alert"`.

**States:** hover, focus (an accent ring), `aria-invalid`.
