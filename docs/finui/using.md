# Install

FinUI is copied into your project, not installed as a package. You need a project with React 19 and TypeScript, and a
bundler that takes TSX and CSS: [Vite](https://vite.dev/) and [Next.js](https://nextjs.org/) both do as they come.

Starting from nothing? `npm create vite@latest my-app -- --template react-ts`, then `cd my-app` and `npm install`.

## 1. Copy FinUI in

In your project's folder:

```sh
curl -fsSL https://finui.finstats.no/install.sh | sh
```

That makes `./finui`: every component, its styles, the fonts and the licences. It needs nothing but `curl` and `sh`, writes
only into an empty folder (`--dir src/finui` names another), and fetches everything before it writes anything. With
[a preset](create.md), its code goes last: `… | sh -s -- 0101`.

## 2. Say where it is

One alias, so that every example on these pages works as it stands.

=== "Vite"

    In `tsconfig.app.json`, under `compilerOptions`:

    ```json
    "paths": {
      "@/components/ui/*": ["./finui/components/ui/*"]
    }
    ```

    And in `vite.config.ts`, so that Vite reads it there (Vite 8 and newer):

    ```ts
    import react from '@vitejs/plugin-react';
    import { defineConfig } from 'vite';

    export default defineConfig({
      plugins: [react()],
      resolve: { tsconfigPaths: true },
    });
    ```

    An older Vite is told by itself: `resolve: { alias: { '@/components/ui': '/finui/components/ui' } }`.

=== "Next.js"

    In `tsconfig.json`, above the alias that is there already:

    ```json
    "paths": {
      "@/components/ui/*": ["./finui/components/ui/*"],
      "@/*": ["./*"]
    }
    ```

## 3. Its stylesheet

Once, where your app starts. `finui.css` is every stylesheet joined, in the right order; leave out the CSS the template
came with, which was made for another page.

=== "Vite"

    ```tsx title="src/main.tsx"
    --8<-- "main.tsx"
    ```

=== "Next.js"

    ```tsx title="app/layout.tsx"
    --8<-- "next-layout.tsx"
    ```

## 4. A first component

=== "Vite"

    ```tsx title="src/App.tsx"
    --8<-- "App.tsx"
    ```

=== "Next.js"

    ```tsx title="app/page.tsx"
    --8<-- "next-page.tsx"
    ```

    The components keep state and listen for keys, so a file that imports them is a client component: it begins with
    `'use client'`. A server component draws yours, and passes it what it fetched. They are drawn on the server all the
    same, and come alive in the browser.

    The [calendar](components/calendar.md), the [date picker](components/date-picker.md) and the
    [date range](components/date-range.md) go by today's date, which a page built ahead of time cannot know. With Next's Cache Components on, put them in a `<Suspense>`.

From here: the [components](components/index.md), each with an example to copy.

## Once in an app

Three things float over every page or work on all of it, and are drawn once, at the app's root. Without the first,
[`toast()`](components/toast.md) has nowhere to be shown; without the second, a [chart](components/bar-chart.md) has no
[tooltip](components/tooltip.md); the third makes [icons move](icons.md) when what they are in is pointed at.

```tsx
--8<-- "frame.tsx"
```

## Light and dark

Both are there from the start: the theme follows the device. `data-theme="light"` or `"dark"` on `<html>` chooses one
instead, and the [theme switch](components/theme-switch.md) lets a person do it:

```tsx
--8<-- "theme.tsx"
```

In CSS of your own, use the tokens (`var(--bg-2)`, `var(--text-muted)`, `var(--accent)`; they are all in
`finui/tokens.css`), and it follows along.

## In another language

The words a component writes itself (a dialog's *Close*, an error's *Try again*, a table's *No results*) are English
until the app hands FinUI its own, and numbers and dates are written in the app's language. `lib/i18n.ts` is the whole of
it: call `words()` once, before anything is drawn, with the texts by component and key and the language's tag (BCP 47).

```ts
--8<-- "words.ts"
```

A text may hold `{name}` placeholders, and a text that depends on a number is an object of plural forms
(`{ "one": "…", "other": "{count} …" }`). A key FinUI is given no word for stays English.
`grep -rhoE "say\('[^']+', '[^']+'" finui/components` lists every key there is, with its English.

## With FinMotion

FinUI is still on purpose: every component is plain and complete without movement. [FinMotion](../finmotion/index.md) is
how it moves, a project of its own put on top: toggles thrown, tabs whose line inches across, charts that draw themselves,
notices held like a hand of cards. FinUI needs no change for it, and [two more lines](../finmotion/install.md) put it in.

## With Preact

The components use only what React 19 and [Preact](https://preactjs.com/)'s `preact/compat` both have, and FinStats and
FinUI's own site run them on Preact. Alias `react` and `react-dom` to it, as
[Preact's guide](https://preactjs.com/guide/v10/getting-started/#aliasing-react-to-preact) says. Three things come out
otherwise there:

- **React refuses an address that is a script** (`javascript:…` in a link); Preact puts it in the page. If an address can
  come from somebody else, guard it yourself.
- **`tabIndex` on an SVG element** is written as it is spelled, and in SVG that is no attribute: the keyboard passes a chart
  by.
- **`spellCheck={false}`** is left out instead of written, and the browser checks the spelling.

One file puts all three right. Import it first, before anything is drawn:

```ts
--8<-- "preact.ts"
```

## What you got

```
finui/
  finui.css             every stylesheet joined: the one to import
  tokens.css base.css   the colours and measures; the fonts and the reset
  components/ui/        a component to a file, its CSS beside it, its pure rules in <name>.plan.ts where it has any
  lib/                  what they share: the icons, the words, the overlays
  fonts/                Inter and JetBrains Mono, with their licences
  registry.json         every component: its files, the tokens it reads, the components it is built with
```

Change what you like. `finui.css` is made of the others, so a change to a component's own CSS goes there too, or import
`tokens.css`, `base.css` and the components' stylesheets one by one, in `registry.json`'s order, instead of it.

Only the look, for a page that is not React? `sh -s -- --css` copies `finui.css` and its fonts alone, and the classes are
the ones the components write.
