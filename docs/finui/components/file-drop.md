---
title: File drop
description: "Takes files dropped on it or chosen by pressing it, says what it cannot take and why, and shows each file as it goes."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# File drop

Takes files dropped on it or chosen by pressing it, says what it cannot take and why, and shows each file as it goes.

[See it live](https://finui.finstats.no/#/file-drop){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/file-drop.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { FileDrop, type DroppedFile, type RefusedFile } from '@/components/ui/file-drop';

export function PosterUpload() {
  const [files, setFiles] = useState<DroppedFile[]>([]);

  function add(taken: File[], refused: RefusedFile[]) {
    const posters = taken.map(({ name, size }) => ({ name, size, progress: 1 }));
    const problems = refused.map(({ file, reason }) => ({ name: file.name, error: reason }));
    setFiles([...files, ...posters, ...problems]);
  }

  return (
    <FileDrop
      label="Drop posters here"
      help="Pictures up to 5 MB each."
      accept="image/*"
      multiple
      maxSize={5 * 1024 ** 2}
      onFiles={add}
      files={files.map((file) => ({ ...file, onRemove: () => setFiles(files.filter((other) => other !== file)) }))}
    />
  );
}
```

## Import

```tsx
import { FileDrop } from '@/components/ui/file-drop';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md).

## When to use it

An import (a tracker’s backup), a restore, a poster. `accept` and maxSize decide what it takes; `onFiles` hands over the files it took and those it refused with a reason; `files` lists them with their progress.

**Not for:** A form field that only ever takes one small file nobody drags (a plain file input in a field is enough).

**Comes as:** one file, several, with files on their way, a file refused.

## Props

One marked * has to be given.

### `<FileDrop>`

A place to drop files, or press to choose them. What it cannot take is refused with the reason.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | `'Drop a file here'` | What to drop: "Drop a backup here". |
| `help` | `string` |  | What it takes, in words. |
| `accept` | `string` | `''` | What it takes, as `<input type="file">` reads it: ".jsonl,.jsonl.gz", "image/\*". |
| `multiple` | `boolean` | `false` | Takes several. |
| `maxSize` | `number` | `Infinity` | In bytes. |
| `onFiles` | `(taken: File[], refused: RefusedFile[]) => void` |  | The files it took, and those it refused, each with the reason. |
| `files` | `DroppedFile[]` | `[]` | The files under it, as they go. |

</div>

#### `RefusedFile`

<div class="fs-stack fs-props" markdown>

| Field | Type |
| --- | --- |
| `file` * | `File` |
| `reason` * | `string` |

</div>

#### `DroppedFile`

A file the drop lists.

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `name` * | `string` | Its name. |
| `size` | `number` |  |
| `progress` | `number | null` | How far along it is, 0 to 1; left out for a file that is only listed. |
| `error` | `string | null` | Why it was refused, or what went wrong. |
| `onRemove` | `() => void` |  |

</div>

### Besides

- `fileSize(bytes)`: In file-drop.plan: 1536 → "1.5 KB"

## Keyboard and accessibility

A real file input inside the `<label>`: the keyboard reaches it and Space opens the chooser. Each file says its state in words; a bar is `role="progressbar"`; remove buttons name their file.

**States:** a file dragged over it, uploading (a bar), done, refused.
