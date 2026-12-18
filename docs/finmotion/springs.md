# Four springs

Everything moves on one of four springs, each a feeling:

| spring | for |
|---|---|
| **settle** | the default: arrives quickly and rests without a wobble you could name |
| **snap** | what the hand does: toggles, presses, a knob meeting its end |
| **drift** | what lands: a card dealt, a stamp, a bookmark falling into place |
| **glide** | the large and the slow: sheets, pages, a morph across the screen |

Each is physics (a stiffness and a damping, `lib/springs.ts`) simulated once and compiled to what CSS understands: a
`linear()` curve and the time it takes to rest. `lib/springs.css` keeps them as tokens (a test holds the two together), so a
transition, a keyframe and a script move alike:

```css
.thing { transition: translate var(--spring-snap); }
```

In a component, a hook plays keyframes on one of them:

```tsx
--8<-- "bump.tsx"
```

[Functions](functions.md) has the same for a script, and [`useSpring()`](react/use-spring.md) a spring's time and curve for
what is timed outside CSS. Something on its way out is `{ leaving: true }`: a third of its spring, speeding up, so it is out
of the way.

## A drawer held by the finger

A FinUI drawer that rises from the bottom can be dragged by its head. It follows the finger down, and upwards it gives
like a band. Let go after a small pull, and **drift** takes it home from where it was left. Flick it down, or drag it past
half its height, and **glide** takes it away, as its × does.
