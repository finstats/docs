// # Around a request
// Loading, failed or here: the three things a view that asks a server can say.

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
