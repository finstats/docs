# Install

FinMotion is source you copy and own, like FinUI, and goes beside it. One command copies it into `./finmotion` (its files,
and `finmotion.css`, every stylesheet joined in order) with nothing but `curl` and `sh`. It writes only into an empty folder
(`--dir` names another) and fetches everything before it writes anything.

## On FinUI

[Install FinUI](../finui/using.md) first. Then, from the same folder:

```sh
curl -fsSL https://finmotion.finstats.no/install.sh | sh
```

Add its alias beside FinUI's, in `tsconfig.app.json` (Vite) or `tsconfig.json` (Next.js), under `compilerOptions`:

```json
"paths": {
  "@/components/ui/*": ["./finui/components/ui/*"],
  "@/components/motion/*": ["./finmotion/components/motion/*"]
}
```

=== "Vite"

    Its stylesheet comes after FinUI's, and `<Motion>` stands once around the app:

    ```tsx title="src/main.tsx"
    --8<-- "main-motion.tsx"
    ```

=== "Next.js"

    Its stylesheet comes after FinUI's in `app/layout.tsx`: `import '../finmotion/finmotion.css'`.

    `<Motion>` goes into the page, not the layout. React brings a layout to life before the page in it, and FinMotion would
    add to what React has yet to look at; React then says so in the console, and draws that part again. It keeps to the
    browser, so it passes through a file that begins with `'use client'`:

    ```tsx title="app/motion.tsx"
    --8<-- "motion.tsx"
    ```
    ```tsx title="app/page.tsx"
    --8<-- "next-page-motion.tsx"
    ```

    What streams in later, in a `<Suspense>` of its own, gets a `<Motion>` inside that boundary for the same reason. Two on a
    page move nothing twice.

From then on the FinUI components FinMotion has a part for [move](parts.md), the ones there now and the ones drawn later, in
a dialog or a drawer too. FinUI needs no change for it: each part finds its component by FinUI's own classes.

`<Motion parts={…}>` takes [some of the parts](react/motion.md) rather than all.

## On its own

Without FinUI there is nothing for the parts to move, so leave `<Motion>` out. The springs, the pieces and the hooks are
yours on anything:

```tsx
--8<-- "plays.tsx"
```

`finmotion.css` gives every element the four springs as tokens, for CSS of your own:

```css
.menu { transition: translate var(--spring-snap), opacity var(--spring-settle); }
```

The pace is then FinMotion's own, 1 (there is no FinUI Motion choice to follow), and reduced motion still stills everything.

## Without React

What moves FinUI's components knows of the page and not of React. Bundle `motion()` and call it once; it answers the function
that stops it all.

```ts
--8<-- "vanilla.ts"
```

## By hand

Clone the repository and copy `components/`, `lib/`, `parts/`, `registry.json` and `LICENSE` into your project. Import
`lib/springs.css` and then each CSS file `registry.json` lists, in its order, or join them into one `finmotion.css`
(`node tools/build-site.mjs <folder>`, after `npm ci`, writes one into `<folder>/finmotion/`). `examples/`, `site/` and
`tools/` are not part of FinMotion.
