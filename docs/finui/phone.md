# On a phone

Every component is readable and usable at 360 px. These are made for a phone first, and the gallery's
[Phone block](https://finui.finstats.no/#/block-phone) shows them together, on one phone's screen.

## A sheet

[`<Sheet>`](components/sheet.md) slides a panel up from the bottom of the screen, over the page it belongs to: a list to
choose from, or a few details. On a phone it has a handle. Pull it down a little and let go, and the sheet stays; flick it
down, or drag it past half its height, and it closes, as it does with a tap on the handle or beside the sheet. In a wider
window it has its title and a × instead.

```tsx
--8<-- "film-sheet.tsx"
```

`start` is the row to have in view when it opens. The keyboard works as in a dialog: Tab stays inside, Esc closes the top
sheet only, and the focus goes back to what opened it. `into` is an element to open it in instead of the page, such as a
phone's frame in a preview.

For a panel from a side, or one with buttons at its foot, use the [drawer](components/drawer.md). For a question that needs
an answer before anything else, use the [modal](components/modal.md).

### A sheet of your own

`useSheetDrag()` and `<SheetHandle>` are the drag alone, by the same rules, for a sheet an app draws itself, such as one
that can grow:

```tsx
--8<-- "own-sheet.tsx"
```

## A jump bar

[`<JumpBar>`](components/jump-bar.md) says where a long page is, and goes to any other part of it: the part being read
stands between an arrow to the one before and one to the next, and a tap on it lists them all in a sheet. It is for
versions, chapters or seasons, where a list beside the page does not fit. FinStats' Patch notes have such a bar.

```tsx
--8<-- "seasons.tsx"
```

`newer` and `older` name the two arrows for a screen reader, when *Previous* and *Next* are not the right words. Where
the bar sits, whether it stays at the top and how the page gets to a part are the app's to decide.

## A menu

[`<MobileNav>`](components/mobile-nav.md) is a phone's menu in five styles, and
[`<DesktopNav>`](components/desktop-nav.md) the one for a wide screen, in eight. Which of them is drawn, and where the
person's choice of style is kept, is the app's.
