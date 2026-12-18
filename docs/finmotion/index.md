# FinMotion

<p align="center"><img src="../assets/finmotion-logo.svg" width="88" height="88" alt=""></p>

How [FinUI](../finui/index.md) moves. FinUI is the components: still, plain, complete on their own; FinMotion is an extra
you put on top: one stylesheet and one component, `<Motion>`, and what FinUI draws moves: its switches, tabs, charts,
tables, notices, dialogs and drawers among it. A phone's sheets keep the slide FinUI gives them.

**FinMotion is written in TypeScript**, like FinUI: React and plain CSS that you copy and own, with no dependency but React.

[Install it](install.md){ .md-button .md-button--primary } [What moves](parts.md){ .md-button }

**[See every part move, and try FinUI's Motion choice on it →](https://finmotion.finstats.no/)**

## Once, around the app

```tsx
--8<-- "main-motion.tsx"
```

Nothing else in the app changes for it.

- **[What moves](parts.md)** by itself: a switch thrown, an underline that inches, charts that draw themselves.
- **[Classes you add](classes.md)** where an entrance or a flourish belongs: numbers that roll up, rows dealt in.
- **In React**, pieces for what is yours: [`<Odometer>`](react/odometer.md), [`<Deal>`](react/deal.md),
  [`<Flip>`](react/flip.md), [`<Presence>`](react/presence.md), and the hooks [`usePlay()`](react/use-play.md),
  [`useSpring()`](react/use-spring.md), [`useFollower()`](react/use-follower.md) and
  [`useWhenSeen()`](react/use-when-seen.md).
- **[Functions](functions.md)** for a script: the same movements, without React.

## It follows FinUI, and the person

- **FinUI's Motion choice is the pace.** A FinUI preset says Quick, Slow or Off through `--ease`; `<Motion>` reads it, and
  every spring's time is multiplied by it (`--fm-pace`): quicker, slower, or still.
- **Reduced motion stills everything**, above whatever a page or a script set.
- **Nothing moves by itself**: a part moves when something happens to its component. What a person does moves at once; an
  entrance waits to be asked for.

## What it keeps to

- Every colour is one of FinUI's tokens; FinMotion names none of its own.
- It styles FinUI's classes (`fui-`) and its own (`fm-`), nothing else.
- It imports nothing from outside itself but React, not even FinUI: it moves what is on the page.
- What React drew stays React's. A part plays an animation, marks an element with a `data-fm-` attribute or lays an element
  of its own beside it; it never moves, removes or rewords what a component drew, and it stands a render at any moment.

GPL-3.0-only, as FinUI and FinStats.
