---
title: Desktop nav
description: "The menu of a wide screen, in eight styles the person chooses between, the sidebars on either side."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Desktop nav

The menu of a wide screen, in eight styles the person chooses between, the sidebars on either side.

[See it live](https://finui.finstats.no/#/desktop-nav){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/desktop-nav.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { DesktopNav, type DesktopNavPage } from '@/components/ui/desktop-nav';
import { SearchPanel } from '@/components/ui/search';

const PAGES: DesktopNavPage[] = [
  { key: 'home', href: '#home', label: 'Dashboard', icon: 'home', group: 'You', primary: true },
  { key: 'activity', href: '#activity', label: 'Activity', icon: 'activity', group: 'Watching', primary: true },
  { key: 'libraries', href: '#libraries', label: 'Libraries', icon: 'library', group: 'Library' },
  { key: 'settings', href: '#settings', label: 'Settings', icon: 'settings', group: 'Server' },
];

export function PinnedSidebar() {
  const [pins, setPins] = useState<string[] | null>(null);   // null: the primary pages
  const [words, setWords] = useState<string | null>(null);   // null: no search
  const close = () => setWords(null);
  const rows = PAGES.filter((page) => page.label.toLowerCase().includes((words ?? '').toLowerCase()));

  return (
    <div className="fui-desktop-nav__demo">
      <DesktopNav
        contained
        style="pinned"
        pages={PAGES}
        current="home"
        brand={{ name: 'Example', href: '#' }}
        me={{ name: 'alice', role: 'Viewer', href: '#me' }}
        pins={pins}
        onPins={setPins}
        onSearch={() => setWords('')}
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
import { DesktopNav } from '@/components/ui/desktop-nav';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md) and [Search](search.md).

## When to use it

Once, above the width where [mobile-nav](mobile-nav.md) takes over. The app keeps the person’s choice (style, side, pins), says which page is open (`current`) and lays its page beside what STYLES says the style keeps.

**Not for:** Choosing the style for the person. A side for a dock or a command bar: sideOf answers none. Pages that are not pages (a sign-out).

**Comes as:** Sidebar: Every page in one quiet list down the side., Grouped: The same list in named groups, so a page is found by where it lives., Rail that opens: Icons until the pointer comes, then the whole sidebar over the page., Search first: A large search above the pages, and rows a little larger., Dock: The pages in a dock at the bottom; the status bar moves to the top., Command bar: No list on screen: the page’s name at the top opens every page., Pinned: The pages you pin on top, every page below in its group., Coloured tiles: Each icon in a tile coloured by its group.

## Props

One marked * has to be given.

### `<DesktopNav>`

The menu of a wide screen, in eight styles the person chooses between: six sidebars on either side, a dock at the bottom and a command bar at the top. Which style, which side, which page is open and what is pinned are the app's.

<div class="fs-stack fs-props fs-props--defaults" markdown>

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `style` | `'sidebar' | 'grouped' | 'rail' | 'search' | 'dock' | 'command' | 'pinned' | 'tiles'` |  | The style the person chose, one of STYLES (desktop-nav.plan.ts), which also says what of the window each keeps. |
| `side` | `'left' | 'right'` | `'left'` | Which side, for the styles that stand on one. |
| `pages` * | `DesktopNavPage[]` |  | `[{ key, href, label, icon, group, primary, dot }]`. |
| `current` | `string | null` |  | The key of the page that is open. |
| `brand` | `{ name?: ReactNode; mark?: ReactNode; href?: string }` |  | `{ href, mark, name }`. |
| `me` | `{ href: string; name: string; avatar?: ReactNode; role?: ReactNode }` |  | Who is signed in. |
| `theme` | `ReactNode` |  | The app's theme control. It stands at the foot beside `me`; where a style has no room, both are behind the avatar. |
| `onSearch` | `(from: HTMLElement) => void` |  | The menu's search was pressed: hand it a `<SearchPanel>` as `search`. Without this it has no search. |
| `search` | `ReactNode` |  | The open search, in the place the style has for it. Taken away, it closes back into the menu. |
| `returnFocus` | `boolean` | `true` | Whether closing the search gives the focus back to what had it: not when a page was chosen in it. |
| `searchControl` | `RefObject<HTMLButtonElement | null>` |  | Gets the menu's own search control, for an app whose search opens somewhere else and grows out of it there. |
| `keys` | `string` | `''` | The shortcut to say beside the search: 'Ctrl Space'. The app listens for it. |
| `pins` | `string[] | null` |  | The keys of the pages pinned, for the style that has pins: null until the person has pinned any. Without it the menu keeps them itself. |
| `onPins` | `(pins: string[]) => void` |  | Told the addresses that are pinned, in order, each time they change. |
| `insets` | `{ top?: number; bottom?: number }` |  | What the app keeps of the window's top and bottom, in px: its status bar. |
| `label` | `string` | `'Pages'` | The pages' name for a screen reader. |
| `contained` | `boolean` |  | Inside its positioned parent instead of the window (a gallery's frame). |
| `className` | `string` |  | A class of yours, beside its own. |

</div>

#### `DesktopNavPage`

<div class="fs-stack fs-props" markdown>

| Field | Type | What it does |
| --- | --- | --- |
| `key` * | `string` | What tells it from the others. |
| `href` * | `string` | Where it leads. |
| `label` * | `string` | Its words. |
| `icon` * | `IconName` | The icon before its words. |
| `group` | `string` | The group it lives in, for the styles that show them. |
| `primary` | `boolean` | Pinned until somebody pins for themselves. |
| `dot` | `boolean` | Something new there. |

</div>

### Besides

- `STYLES in desktop-nav.plan.ts`: `[{ key, label, line, edge, size }]`: edge is side, bottom or top, size its px

## Keyboard and accessibility

Links are links, the open page `aria-current`; a page named only by its icon (the dock) carries its name as `aria-label` and shows it beside the pointer. The avatar’s popover says `aria-expanded` on its button, closes on Esc or a press elsewhere and gives the focus back. A pin says `aria-pressed`.

**States:** is-current: the open page (`aria-current="page"`), on the right (`fui-desktop-nav--right`), a pinned page (Pinned), a page with something new (dot), is-searching: the menu has become its search, is-tucked: the dock, while the page scrolls down.
