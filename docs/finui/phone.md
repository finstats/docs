# On a phone

Every component is readable and usable at 360 px. These are made for a phone first, and the gallery's **Phone** block
shows them together, on one phone's screen.

## A sheet

`openSheet()` slides a panel up from the bottom of the screen, over the page it belongs to: a list to choose from, or a
few details. On a phone it has a handle. Pull it down a little and let go, and the sheet stays; flick it down, or drag it
past half its height, and it closes, as it does with a tap on the handle or beside the sheet. In a wider window it has its
title and a × instead.

```js
import { h } from './finui/core.js';
import { openSheet } from './finui/components/sheet/sheet.js';

const rows = ['Low Orbit', 'Winterline', 'Big Buck Bunny'].map((name) => h('p', null, name));
const sheet = openSheet({
  title: 'Choose a title',
  body: rows,
  start: rows[1],                         // in view when it opens
  onClose: () => console.log('closed'),   // told once, when the sheet is gone
});
sheet.close();                            // and closed from code
```

The keyboard works as in a dialog: Tab stays inside, Esc closes the top sheet only, and the focus goes back to what
opened it. `into` names an element to open it in instead of the page, such as a phone's frame in a preview.

`handle()` is the handle alone, for a sheet an app draws itself:

```js
import { handle } from './finui/components/sheet/sheet.js';

panel.prepend(handle(panel, {
  down: () => close(),    // flicked down, or let go past half its height
  tap: () => close(),
  up: () => grow(),       // only for a sheet that can grow; left out, it gives a little and goes back
}));
```

For a panel from a side, or one with buttons at its foot, use the drawer. For a question that needs an answer before
anything else, use the modal.

## A jump bar

`jumpBar()` says where a long page is, and goes to any other part of it: the part being read stands between an arrow to
the one before and one to the next, and a tap on it lists them all in a sheet. It is for versions, chapters or seasons,
where a list beside the page does not fit. FinStats' Patch notes have such a bar.

```js
import { jumpBar } from './finui/components/jump-bar/jump-bar.js';

const bar = jumpBar({
  label: 'Seasons',
  groups: [{ title: 'Low Orbit', items: [
    { key: 's1', label: 'Season 1', note: '2024' },
    { key: 's2', label: 'Season 2', note: '2025', mark: 'Watching' },
  ] }],
  value: 's1',
  onPick: (key) => document.getElementById(key).scrollIntoView(),
});
document.querySelector('main').prepend(bar.el);
bar.show('s2');   // the page was scrolled there: only the bar changes
```

`newer` and `older` name the two arrows for a screen reader, when *Previous* and *Next* are not the right words. Where
the bar sits, whether it stays at the top and how the page gets to a part are the app's to decide.

## The Phone block

[FinUI create](https://finui.finstats.no/create/) and the gallery's blocks show a phone's screen: a page with the app's
menu, in any of the [mobile menu's](https://finui.finstats.no/#/components) styles, and a jump bar over it, with the menu
or the list open. In the gallery, switches choose the menu, leave the bar out and open either; in FinUI create you see how
they look in the colours, corners and spacing you pick.
