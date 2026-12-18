# Where things are

```
components/motion/  for React: <Motion>, <Odometer>, <Deal>, <Flip>, <Presence> and the hooks
lib/                the springs (springs.ts, springs.css) and moving from script (motion.ts)
parts/              one file per FinUI component FinMotion moves, its CSS and its pure rules beside it; index.ts lists them
examples/           one complete example for every part and every piece: the ones on these pages
registry.json       every file that ships, in the order a page loads the stylesheets
site/               the site, which is not part of FinMotion: it is built, never copied into a page
tools/              build-site.mjs, which builds it, and install.sh, the installer it serves
```

## A part of your own

A part is a name, a selector, and what to do with an element that matches it. `motion()` calls `enhance()` once for each, the
ones there now and the ones drawn later, and what it answers when the element leaves.

```ts
--8<-- "own-part.ts"
```

In React, hand the same list to `<Motion parts={…}>`. Three things keep a part and React out of each other's way:

- **Mark an element with a `data-fm-` attribute, never with a class.** React writes `className` whole, and a class it did not
  write is gone at the next render.
- **Listen to the page changing, not to the click.** A click is heard before React has answered it. A MutationObserver, on
  an attribute or the text, runs once the answer is there and before it is painted.
- **Add, and take away what you added**, but leave what React drew where it stands, with the words it has.

## The site

[The site](https://finmotion.finstats.no/) is made of FinUI, as FinUI's own is, and wears FinMotion as any page
does: a page for each part, with the component to press, sort, drag or scroll and its code beside it; the four springs, run
and drawn; FinUI's Motion choice to change the pace; and a switch that takes FinMotion off, so FinUI is seen as it ships.
The pages workflow builds it on every push to `main` with a FinUI checkout beside FinMotion; to see it here, with FinUI in
`../finui`:

```sh
npm ci
node tools/build-site.mjs /tmp/finmotion-site && python3 -m http.server -d /tmp/finmotion-site 8767
```
