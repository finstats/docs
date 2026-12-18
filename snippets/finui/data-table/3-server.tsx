// # Sorted by the server
// A list that comes a page at a time cannot be sorted in the browser: it would only shuffle the page on screen. With
// `server`, a press on a header asks for another order instead.

import { useEffect, useState } from 'react';
import { DataTable, type SortDir } from '@/components/ui/data-table';

interface Play {
  id: number;
  title: string;
  who: string;
  minutes: number;
}

/** Stands in for GET /api/plays?sort=…&dir=…, which sorts every play there is and answers the first page. */
async function fetchPlays(key: string, dir: SortDir): Promise<Play[]> {
  const plays: Play[] = [
    { id: 1, title: 'Sintel', who: 'alice', minutes: 15 },
    { id: 2, title: 'Spring', who: 'bob', minutes: 8 },
    { id: 3, title: 'Tears of Steel', who: 'carol', minutes: 12 },
  ];
  const by = key as keyof Play;
  const sorted = plays.toSorted((a, b) => (a[by] < b[by] ? -1 : 1));
  return dir === 'asc' ? sorted : sorted.reverse();
}

export function PlaysTable() {
  const [plays, setPlays] = useState<Play[]>([]);
  const [order, setOrder] = useState<{ key: string; dir: SortDir }>({ key: 'minutes', dir: 'desc' });

  useEffect(() => {
    let current = true;
    fetchPlays(order.key, order.dir).then((rows) => {
      if (current) setPlays(rows);
    });
    return () => {
      current = false;
    };
  }, [order]);

  return (
    <DataTable
      rows={plays}
      rowKey={(play) => play.id}
      server={{ ...order, onSort: (key, dir) => setOrder({ key, dir: dir || 'asc' }) }}
      columns={[
        { key: 'title', header: 'Title', rowHeader: true, cell: (play) => play.title },
        { key: 'who', header: 'Who', cell: (play) => play.who },
        { key: 'minutes', header: 'Minutes', align: 'right', cell: (play) => play.minutes },
      ]}
    />
  );
}
