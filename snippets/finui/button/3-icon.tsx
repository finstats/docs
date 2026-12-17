// # With an icon, or an icon alone
// An icon is hidden from screen readers, so a button that is only an icon needs an `aria-label`.

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

export function LibraryTools() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Button><Icon name="plus" size={14} /> Add a library</Button>
      <Button variant="icon" aria-label="Search the library"><Icon name="search" size={18} /></Button>
    </div>
  );
}
