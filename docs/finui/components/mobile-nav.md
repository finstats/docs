---
title: Mobile nav
description: "The menu of a phone, in five styles the person chooses between: Tab bar, Peek, Full screen, Thumb arc and Address bar."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Mobile nav

The menu of a phone, in five styles the person chooses between: Tab bar, Peek, Full screen, Thumb arc and Address bar.

[See it live](https://finui.finstats.no/#/mobile-nav){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/mobile-nav.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { MobileNav, type MobileNavPage } from '@/components/ui/mobile-nav';
import { SearchPanel } from '@/components/ui/search';

const PAGES: MobileNavPage[] = [
  { key: 'home', href: '#home', label: 'Dashboard', icon: 'home', primary: true },
  { key: 'activity', href: '#activity', label: 'Activity', icon: 'activity', primary: true },
  { key: 'libraries', href: '#libraries', label: 'Libraries', icon: 'library', primary: true },
  { key: 'users', href: '#users', label: 'Users', icon: 'users', primary: true },
  { key: 'settings', href: '#settings', label: 'Settings', icon: 'settings' },
];

export function PhoneMenu() {
  const [words, setWords] = useState<string | null>(null);   // null: no search
  const close = () => setWords(null);
  const rows = PAGES.filter((page) => page.label.toLowerCase().includes((words ?? '').toLowerCase()));

  return (
    <div className="fui-mobile-nav__demo">
      <MobileNav
        contained
        style="tabs"
        pages={PAGES}
        current="home"
        onSearch={() => setWords('')}
        onSearchEnd={close}
        search={words !== null && (
          <SearchPanel value={words} onChange={setWords} groups={[{ title: 'Pages', rows }]} onPick={close} onEscape={close} />
        )}
      />
    </div>
  );
}
```

## Import

```tsx
import { MobileNav } from '@/components/ui/mobile-nav';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Search](search.md) and [Sheet](sheet.md).

## When to use it

Once, below the width where a sidebar fits. The app keeps the person’s choice, says which page is open (`current`) and gives a place in its bar (`triggerIn`) for the button of the styles that have none of their own.

**Not for:** Choosing the style for the person: every style is a whole menu, and the choice is theirs. A second menu on the same screen. Pages that are not pages (a sign-out): those belong in foot.

**Comes as:** Tab bar: Four pages always at the bottom; More raises the rest., Peek: A sheet that opens half way on the pages used most; drag it up for all of them., Full screen: The whole screen becomes the menu, in large type., Thumb arc: A corner button fans every page out around the thumb., Address bar: A pill at the bottom names the page you are on and grows into the menu.

## Props

One marked * has to be given.

### `<MobileNav>`

The menu of a phone, in five styles the person chooses between. Every style closes on Esc, on a press beside it and on a page chosen, and gives the focus back to what opened it. Which style, which page is open and what sits at its foot are the app's.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `style` | `'tabs' | 'peek' | 'full' | 'arc' | 'address'` |  | The style the person chose: `'tabs'` (Tab bar), `'peek'`, `'full'` (Full screen), `'arc'` (Thumb arc) or `'address'`. |
| `pages` * | `MobileNavPage[]` |  | `[{ key, href, label, icon, primary, dot }]`: primary asks for a place in the bar, dot marks something new. |
| `current` | `string | null` |  | The key of the page that is open. |
| `open` | `boolean` |  | Without it the menu opens and closes by itself; with it, close it as the page changes under it. |
| `defaultOpen` | `boolean` | `false` | Starts open, for a menu that holds its own state. |
| `onOpenChange` | `(open: boolean) => void` |  | It was opened, or asks to be closed. |
| `triggerIn` | `HTMLElement | null` | `null` | Where the button that opens it goes for the styles without one of their own (Peek, Full screen): a place in the app's bar, null while there is none yet. |
| `foot` | `ReactNode` |  | The app's own, at the foot of the menu: who is signed in, a theme switch. |
| `onSearch` | `(from: HTMLElement) => void` |  | The menu's search was pressed: hand it a `<SearchPanel>` as `search`. Without this it has no search. |
| `search` | `ReactNode` |  | The open search, in the place the style has for it. Taken away, it closes back into what opened it. |
| `searchFrom` | `RefObject<HTMLElement | null>` |  | The app's own search button, which a search opened from outside the menu grows out of and goes back into. |
| `returnFocus` | `boolean` | `true` | Whether closing the search gives the focus back to what opened it: not when a page was chosen in it. |
| `onSearchEnd` | `() => void` |  | The menu let its search go by itself (a press beside it, its handle): take `search` away. |
| `label` | `string` | `'Menu'` | The menu's name for a screen reader. |
| `contained` | `boolean` |  | Inside its positioned parent instead of the window (a gallery's frame), hearing only the keys pressed in it. |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

#### `MobileNavPage`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | What tells it from the others. |
| `href` * | `string` | Where it leads. |
| `label` * | `string` | Its words. |
| `icon` * | `IconName` | The icon before its words. |
| `primary` | `boolean` | It asks for a place in the bar, where the style has one. |
| `dot` | `boolean` | Something new there. |

</div>

### Besides

- `STYLES in mobile-nav.plan.ts`: `[{ key, label, line, space, corner }]`: space is how many px of the bottom of the screen the closed menu keeps

## Keyboard and accessibility

The open menu is a dialog (`aria-modal`) that keeps the Tab key inside it; Esc, the scrim and a handle close it and give the focus back to the button that opened it, which says `aria-expanded`. A link is a link, with `aria-current` on the open page. The search is labelled; Enter opens the first page it found.

**States:** is-open, is-full: Peek drawn up to every page, is-current: the open page (`aria-current="page"`), a page with something new (dot).
