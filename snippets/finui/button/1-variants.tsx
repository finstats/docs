// # Variants
// Primary for the one action a view is for, the default for the rest, ghost where buttons stand in a row, danger for what
// cannot be undone.

import { Button } from '@/components/ui/button';

export function BackupActions() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button variant="primary">Make a backup</Button>
      <Button>Download</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete the backup</Button>
    </div>
  );
}
