// # A row that stays on top
// However the rest are sorted.

import { PlainTable } from '@/components/ui/data-table';

const PEOPLE = [
  { name: 'Everyone', plays: 128 },
  { name: 'alice', plays: 61 },
  { name: 'bob', plays: 40 },
  { name: 'carol', plays: 27 },
];

export function PlaysByPerson() {
  return (
    <PlainTable
      rows={PEOPLE}
      rowKey={(person) => person.name}
      pinned={(person) => person.name === 'Everyone'}
      columns={[
        { key: 'name', header: 'Person', rowHeader: true, cell: (person) => person.name },
        { key: 'plays', header: 'Plays', align: 'right', cell: (person) => person.plays },
      ]}
    />
  );
}
