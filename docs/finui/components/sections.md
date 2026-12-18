---
title: Sections
description: "Shows one section of a long page at a time, with the list of all of them to move between."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Sections

Shows one section of a long page at a time, with the list of all of them to move between.

[See it live](https://finui.finstats.no/#/sections){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/sections.tsx){ .md-button }

```tsx
import { useEffect, useState } from 'react';
import { SectionLayout, SectionNav, type Section } from '@/components/ui/sections';

const SECTIONS: Section[] = [
  { key: 'account', label: 'Account', icon: 'user' },
  { key: 'appearance', label: 'Appearance', icon: 'sliders' },
  { key: 'backups', label: 'Backups', icon: 'server', group: 'Data' },
];

const sectionInAddress = () => SECTIONS.find(({ key }) => location.hash === `#settings/${key}`) ?? SECTIONS[0]!;

export function SettingsPage() {
  const [section, setSection] = useState(SECTIONS[0]!);

  useEffect(() => {
    const follow = () => setSection(sectionInAddress());
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  return (
    <SectionLayout nav={<SectionNav base="#settings" sections={SECTIONS} current={section.key} label="Settings" />}>
      <div className="fui-sections__body"><h2>{section.label}</h2></div>
    </SectionLayout>
  );
}
```

## Import

```tsx
import { SectionNav, SectionLayout, reveal } from '@/components/ui/sections';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Card](card.md) and [Setting row](setting-row.md).

## When to use it

A page of many independent parts (Settings, Server, the gallery). Each section has its own address, so a link lands on it.

**Not for:** Folding sections open and closed: the list navigates instead. Two levels of lists.

**Comes as:** groups with titles, a row of chips on a phone.

## Props

One marked * has to be given.

### `<SectionNav>`

The list of a page's sections, the open one marked: it stays in sight beside them, or is a row of chips on a phone.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `base` * | `string` |  | The address of the page they are in: a section's is `${base}/${key}`. |
| `sections` * | `Section[]` |  | `[{ key, label, icon, group }]`. |
| `current` | `string | null` |  | The key of the one that is open. |
| `label` | `string` | `'Sections'` | The list's name for a screen reader. |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

#### `Section`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | The end of its address. |
| `label` * | `ReactNode` | Its words. |
| `icon` * | `IconName` | The icon before its words. |
| `group` | `string | null` | The title it stands under, with the others that have it. |

</div>

### `<SectionLayout>`

A page that shows one of its sections at a time, the list of them beside it.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `nav` * | `ReactNode` | The list: a `<SectionNav>`. |
| `children` | `ReactNode` | The open section. Which one that is, the app decides: it knows the address. |
| `className` | `string` | A class of yours, beside its own. |

</div>

### `reveal()`

Scroll a row (or a card) into view and mark it for a moment, so the eye lands where a link pointed. `focus` gives its first control the focus too. Answers whether there is one with that id.

```ts
reveal(id: string, focus = false): boolean
```

## Keyboard and accessibility

A `<nav>` of links; the open one says `aria-current="page"`. `reveal()` can move the focus to the row it marks.

**States:** the open section (`aria-current="page"`), is-hit: a row a link pointed at, marked for a moment (reveal).
