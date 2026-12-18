---
title: Hero
description: "Opens a landing page: what it is in a large title, a line or two under it, what to do next, and the thing itself beside it."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Hero

Opens a landing page: what it is in a large title, a line or two under it, what to do next, and the thing itself beside it.

[See it live](https://finui.finstats.no/#/hero){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/hero.tsx){ .md-button }

```tsx
import { Button } from '@/components/ui/button';
import { CodeLine } from '@/components/ui/code-block';
import { Hero } from '@/components/ui/hero';

export function LandingHero() {
  return (
    <Hero
      title="Film night, planned."
      lede="Everybody puts a film on the list; the list picks one."
      actions={
        <>
          <Button variant="primary" href="#/start">Start a list</Button>
          <Button href="#/how">How it works</Button>
        </>
      }
    >
      <CodeLine text="docker run -p 8080:8080 example/film-night" />
    </Hero>
  );
}
```

## Import

```tsx
import { Hero } from '@/components/ui/hero';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Once, at the top of a page that introduces something: a project’s site, a feature’s first screen. `aside` holds what it is about, shown rather than told.

**Not for:** A page that does a job (a dashboard opens on its numbers, with [page-header](page-header.md)). A second one further down.

**Comes as:** with something beside it, with actions, with more under the actions.

## Props

One marked * has to be given.

### `<Hero>`

The opening of a landing page. Once per page, at the top.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `title` * | `ReactNode` | What it is. |
| `lede` | `ReactNode` | A line or two under the title. |
| `actions` | `ReactNode` | What to do next. |
| `aside` | `ReactNode` | The thing itself, beside the words. |
| `children` | `ReactNode` | What goes under the actions: a picker, an install line. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

The page’s one `<h1>`. The actions are buttons or links, in reading order after the words.
