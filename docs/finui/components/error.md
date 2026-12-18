---
title: Error
description: "Says a view could not load, gives the reason, and offers to try again."
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Error

Says a view could not load, gives the reason, and offers to try again.

[See it live](https://finui.finstats.no/#/error){ .md-button .md-button--primary } [The source](https://github.com/finstats/finui/blob/main/components/ui/error.tsx){ .md-button }

```tsx
import { useState } from 'react';
import { ErrorState } from '@/components/ui/error';

const REASON = new Error('The server did not answer within 30 seconds.');

export function LibraryCount() {
  const [error, setError] = useState<Error | null>(REASON);
  const load = () => setTimeout(() => setError(null), 1500);

  if (error) return <ErrorState error={error} onRetry={load} />;
  return <p>1,204 films and 86 shows.</p>;
}
```

## Import

```tsx
import { ErrorState } from '@/components/ui/error';
```

It comes with the rest of [FinUI](../using.md), and is built with [Icon](icon.md), [Button](button.md), [Card](card.md) and [Animated icon](animated-icon.md).

## When to use it

In place of what failed to load, the size of a card or smaller. In a flush card it keeps a margin.

**Not for:** An error for a field (its error prop). An error for an empty result ([empty](empty.md)). Hiding the reason: the words the server gave are shown.

**Comes as:** with Try again, without.

## More examples

### Around a request

Loading, failed or here: the three things a view that asks a server can say.

```tsx
import { useCallback, useEffect, useState } from 'react';
import { ErrorState } from '@/components/ui/error';
import { RankList, type RankRow } from '@/components/ui/rank-list';
import { SkeletonRows } from '@/components/ui/skeleton';

export function MostWatched() {
  const [rows, setRows] = useState<RankRow[]>();
  const [error, setError] = useState<Error>();

  const load = useCallback(async () => {
    try {
      const answer = await fetch('/api/most-watched');
      if (!answer.ok) throw new Error(`The server answered ${answer.status}.`);
      setRows(await answer.json());
      setError(undefined);
    } catch (failure) {
      setError(failure as Error);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (error) return <ErrorState error={error} onRetry={load} />;
  if (!rows) return <SkeletonRows count={5} />;
  return <RankList rows={rows} />;
}
```

## Props

One marked * has to be given.

### `<ErrorState>`

What a view says when it could not load: that it failed, why, and a way to try again.

<div class="fs-stack fs-props" markdown>

| Prop | Type | What it does |
| --- | --- | --- |
| `error` * | `unknown` | What went wrong: an Error's message is shown in its own words. |
| `onRetry` | `() => void` | Adds Try again. |

</div>

Anything else goes on the element it draws: `className`, `style`, `onClick`.

## Keyboard and accessibility

`role="alert"`: announced when it appears. The icon is hidden; the title says it.

**States:** trying again (its icon turns until the view is replaced, or another error arrives).
