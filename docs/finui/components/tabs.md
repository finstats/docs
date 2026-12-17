---
title: Tabs
description: "Shows one of several views of the same thing at a time, under a row of tabs."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Tabs

Shows one of several views of the same thing at a time, under a row of tabs.

[See it live](https://finui.finstats.no/#/tabs){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/tabs.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { Tabs } from '@/components/ui/tabs';

export function FilmTabs() {
  const [tab, setTab] = useState('overview');

  return (
    <Tabs
      label="Big Buck Bunny"
      value={tab}
      onChange={setTab}
      tabs={[
        { key: 'overview', label: 'Overview', panel: <p>A short film about a large rabbit, 2008.</p> },
        { key: 'plays', label: 'Plays', count: 31, panel: <p>31 plays by 5 people.</p> },
        { key: 'files', label: 'Files', count: 2, panel: <p>1080p and 4K.</p> },
      ]}
    />
  );
}
```

## Import

```tsx
import { Tabs } from '@/components/ui/tabs';
```

It comes with the rest of [FinUI](../using.md).

## When to use it

Parts of one page that are read separately: a title’s Overview, Plays and Files; a person’s Activity and Watchlist. count says how many each holds.

**Not for:** Switching how one view is drawn ([segmented](segmented.md): Chart or Table). Steps to go through in order ([steps](steps.md)). Navigating between pages ([top-bar](top-bar.md), [sections](sections.md)).

**Comes as:** plain, with counts, one unavailable, stretched across.

## More examples

### That keep the choice themselves

Leave `value` out, and the tabs remember it. A panel given as a function is drawn when its tab is opened.

```tsx
import { Tabs } from '@/components/ui/tabs';

export function PersonTabs() {
  return (
    <Tabs
      label="alice"
      defaultValue="activity"
      tabs={[
        { key: 'activity', label: 'Activity', panel: <p>Sintel, on Friday evening.</p> },
        { key: 'list', label: 'Watchlist', count: 3, panel: () => <p>Spring, Agent 327 and Caminandes.</p> },
        { key: 'notes', label: 'Notes', disabled: true, panel: null },
      ]}
    />
  );
}
```

## Props

One marked * has to be given.

### `<Tabs>`

Several views of one thing, one at a time under a row of tabs. The arrows move between them, as in any row of tabs.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `label` * | `string` | Their name for a screen reader. |
| `tabs` * | `Tab[]` | `[{ key, label, count, disabled, panel }]`: panel is what it shows, or a function that draws it. |
| `value` | `string` | The key of the tab chosen; without it the component keeps the choice itself, from `defaultValue` on. |
| `defaultValue` | `string` | The one chosen at first. |
| `onChange` | `(key: string) => void` | Told each new value. |
| `fill` | `boolean` | The tabs stretched across the whole width. |
| `className` | `string` | A class of yours, beside its own. |

</div>

#### `Tab`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | What tells it from the others. |
| `label` * | `ReactNode` | Its words. |
| `count` | `number | string | null` | A number beside the name: how many it holds. |
| `disabled` | `boolean` | Shown, and cannot be used. |
| `panel` * | `ReactNode | (() => ReactNode)` | What it shows. A function is asked only while its tab is the one chosen. |

</div>

## Keyboard and accessibility

`role="tablist"` of `role="tab"` buttons, each `aria-selected` and `aria-controls` its `role="tabpanel"`; the arrows move and select, Home and End go to the ends, an unavailable tab is stepped over; only the selected tab is in the tab order.

**States:** selected, disabled, focus-visible.
