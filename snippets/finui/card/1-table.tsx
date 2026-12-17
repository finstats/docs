// # Around a table
// `flush` takes the body's padding away, so the table's own lines reach the card's edges.

import { Card } from '@/components/ui/card';
import { PlainTable } from '@/components/ui/data-table';

const LIBRARIES = [
  { name: 'Films', titles: 214, size: '1.2 TB' },
  { name: 'Shows', titles: 38, size: '860 GB' },
];

export function LibrariesCard() {
  return (
    <Card title="Libraries" flush>
      <PlainTable
        rows={LIBRARIES}
        rowKey={(library) => library.name}
        columns={[
          { key: 'name', header: 'Library', rowHeader: true, cell: (library) => library.name },
          { key: 'titles', header: 'Titles', align: 'right', cell: (library) => library.titles },
          { key: 'size', header: 'Size', align: 'right', cell: (library) => library.size },
        ]}
      />
    </Card>
  );
}
