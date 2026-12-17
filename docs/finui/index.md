# FinUI

<p align="center"><img src="../assets/finui-logo.svg" width="88" height="88" alt=""></p>

**FinUI is written in TypeScript.** It is the React components [FinStats](https://github.com/finstats/finstats) is built from: buttons, fields, checkboxes, sliders,
date pickers and code inputs; cards, tables that sort by meaning, tabs, steps and timelines; dialogs that stack, drawers,
sheets, popovers, menus and toasts; and charts (bars, lines, donuts, heatmaps). Typed `.tsx` files and plain CSS that you copy into
your project and own, in the spirit of shadcn/ui, light and dark from one set of tokens.

[Install it](using.md){ .md-button .md-button--primary } [The components](components/index.md){ .md-button }

**[See FinUI, and try its looks →](https://finui.finstats.no/)** · **[Make it yours in FinUI create →](https://finui.finstats.no/create/)** · **[Make it move with FinMotion →](../finmotion/index.md)**

## A component

```tsx
--8<-- "App.tsx"
```

## What it is

- **Source, not a package.** One command copies the components into your project. They are yours from then on: open
  `button.tsx`, read it, change it.
- **TypeScript, all of it.** Every component is a `.tsx` file in strict TypeScript with its props typed and explained, so
  your editor completes them and a wrong one does not compile. Until December 2026 FinUI was plain JavaScript.
- **React, and nothing else.** Function components for React 19 or [Preact](using.md#with-preact). No other dependency, nothing from a CDN, no styling library: each component has a CSS file
  beside it.
- **Every colour is a token**, and every token is `light-dark(light, dark)` in `tokens.css`: one declaration, both themes.
  No other file names a colour, so a [preset](create.md) restyles all of it.
- **One namespace.** Every class is `fui-` and its component's name: `fui-button`, `fui-button--primary`,
  `fui-card__title`. Nothing of yours is touched.
- **Data-free.** A component never fetches, never reads an app's state and never knows a route: it is given what it
  shows. A poster is given an address, not an id.
- **The same contract everywhere**: operable from the keyboard with a visible focus ring, the right roles and ARIA,
  quiet under `prefers-reduced-motion`, readable in both themes and at 360 px, and what it is given reaches the page as
  text, never as markup.

## How the components are written

What you learn of one holds for the rest.

- **What is in it is its children**: `<Card title="Backups">…</Card>`. Anything else it shows is a prop, and takes words or
  elements alike (`title`, `actions`, `icon`).
- **A value is a pair**: `value` and `onChange`, which is told the new value, not the event. Give `defaultValue` instead,
  and the component keeps it itself. Plain inputs are as React has them, with the event.
- **What opens is declared**: `<Modal open={open} onClose={…}>` is always in your JSX, and `open` says whether it is there.
  It fades out with what it last said.
- **The rest goes through**: `id`, `className`, `aria-*`, `data-*`, `onClick` and `ref` land on the element it draws.

## Trying a component

The [site](https://finui.finstats.no/) opens on a page of an app built from FinUI, which any of FinUI create's whole looks
restyles in place. Every component and block has a page of its own laid out as a workbench: its example as large as the
screen allows and its switches beside it, drawn in the page's theme, or in both themes side by side, or at 360 px. Its
buttons and keys work as they will in an app, because a component that only looks right is no component. Under it stands the
example you can copy, the same file as on the page here.

## Where it is made

FinUI's components are developed in [their own repository](https://github.com/finstats/finui), where the gallery and FinUI
create live too, and FinStats is built with them. Issues and changes are welcome there.

## Licence

FinUI is free software under the [GNU General Public License v3.0](https://github.com/finstats/finui/blob/main/LICENSE)
only, like FinStats. The bundled fonts are under the SIL Open Font License 1.1; their licences are in `fonts/`.
