# Icons that move

Every icon comes twice: still, as [`<Icon>`](components/icon.md) draws it, and moving, as
[`<AnimatedIcon>`](components/animated-icon.md) draws it. A moving icon is drawn in stroke by stroke, does what it is about
(refresh turns, download's arrow drops into its tray, a heart beats, a slider's knobs slide, the trash lifts its lid) and is
drawn out again. At rest it is the still icon, and it stays still with reduced motion and with a preset's Motion: Off.

```tsx
--8<-- "icons.tsx"
```

All of them, by name, are on the gallery's [Foundation page](https://finui.finstats.no/#/foundation), and TypeScript knows
the names: write `name="` and your editor lists them. What each icon does is one line of
`components/ui/animated-icon.motions.ts`.

## In the whole app

`<IconMotion />`, once at the app's root, does it for every `<Icon>` inside a link, a button or a tab: it moves once when
the control is pointed at or focused, the ones there now and the ones drawn later, while an icon among words stays still.

```tsx
--8<-- "frame.tsx"
```

A busy button needs none of it: `<Button busy>` keeps a refresh icon turning while its answer is on the way, and lets it
finish the turn it is in.

## An icon as a file

Every icon is a file of its own too, for where there is no FinUI: `icons/<name>.svg` as it stands still, and
`icons/animated/<name>.svg` moving, with its motion and only the rules that motion needs inside it, still with reduced
motion. Both draw in `currentColor`: the text's colour inline, black in an `<img>`. The site serves them
([`refresh.svg`](https://finui.finstats.no/icons/animated/refresh.svg), for one), the gallery saves any one of them, and in
a checkout of FinUI's repository `npm run icons` writes them all into `icons/`.

```html
<img src="icons/animated/headsetOff.svg" width="24" height="24" alt="Deafened">
```
