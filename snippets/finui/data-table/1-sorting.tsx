// # What a column sorts by
// By the meaning of what its cells say: 850 MB comes before 4.1 GB, and 3d 2h after 52m. Give `value` where the cell says
// something else than it should sort by, `sort` for the way the first press goes, and `sort: false` for a column nobody sorts.

import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';

const BACKUPS = [
  { name: 'Friday night', made: Date.UTC(2026, 9, 2, 3), size: '850 MB' },
  { name: 'Before the update', made: Date.UTC(2026, 8, 28, 19), size: '1.1 GB' },
  { name: 'Saturday night', made: Date.UTC(2026, 9, 3, 3), size: '862 MB' },
];
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

export function BackupsTable() {
  return (
    <DataTable
      rows={BACKUPS}
      rowKey={(backup) => backup.made}
      columns={[
        { key: 'name', header: 'Backup', rowHeader: true, cell: (backup) => backup.name },
        { key: 'made', header: 'Made', cell: (backup) => day.format(backup.made), value: (backup) => backup.made, sort: 'desc' },
        { key: 'size', header: 'Size', align: 'right', cell: (backup) => backup.size },
        { key: 'restore', header: 'Restore', sort: false, cell: () => <Button size="sm">Restore</Button> },
      ]}
    />
  );
}
