---
title: Code block
description: "Shows code to read and take: a command on one line, or panes of code to choose between, each with a way to copy it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Code block

Shows code to read and take: a command on one line, or panes of code to choose between, each with a way to copy it.

[See it live](https://finui.finstats.no/#/code-block){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/code-block.tsx){ .md-button }

```tsx
import { CodeBlock } from '@/components/ui/code-block';

const COMPOSE = `services:
  media:
    image: example/media-server
    ports: ["8096:8096"]
`;

export function ComposeFile() {
  return (
    <CodeBlock
      label="Run it yourself"
      note="Save it as compose.yml, then start it."
      panes={[
        { key: 'yaml', label: 'compose.yml', text: COMPOSE },
        { key: 'sh', label: 'Terminal', text: 'docker compose up -d' },
      ]}
    />
  );
}
```

## Import

```tsx
import { CodeLine, CodeBlock } from '@/components/ui/code-block';
```

It comes with the rest of [FinUI](../using.md), and is built with [Segmented](segmented.md) and [Copy](copy.md).

## When to use it

An install line beside the words that explain it; the TSX and CSS of an example. `note` says how to use what is shown.

**Not for:** Code to run on the page (it is only ever text). Words that are not code: a sentence in a pane reads as something to paste.

**Comes as:** one line, panes with a choice between them, TypeScript and JSX in colour, with a note, filling its container.

## Props

One marked * has to be given.

### `<CodeLine>`

One line to paste, a command most often, and a way to copy it.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `text` * | `string` |  | The line. |
| `label` | `string` | `'Copy the command'` | The copy button's name. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

### `<CodeBlock>`

Code to read and take. It reaches the page as text, never as markup.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `panes` * | `CodePane[]` |  | One shown at a time, with a choice between them when there are several. |
| `defaultValue` | `string` |  | The key of the pane shown first. |
| `note` | `ReactNode` |  | How to use what is shown. |
| `label` | `string` | `'Code'` | The name of the whole, and of the choice between its panes. |
| `fill` | `boolean` |  | As tall as its container, the pane scrolling inside it. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

#### `CodePane`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | What tells it from the others. |
| `label` * | `string` | Its words. |
| `text` * | `string` |  |
| `wrap` | `boolean` | Long lines wrap, as HTML and JSON read best. |
| `lang` | `'tsx'` | Colours the words of TypeScript and JSX; any other code is left plain. |

</div>

## Keyboard and accessibility

Each pane is focusable (tabindex 0) so a keyboard can scroll it; the choice is a segmented radio group; the copy button is named for what it copies.

**States:** copied (the copy button says so).
