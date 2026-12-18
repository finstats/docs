// # From another side
// `side="left"` for a menu, `side="bottom"` for something on a phone.

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChoiceGroup } from '@/components/ui/choice';
import { Drawer } from '@/components/ui/drawer';

const KINDS = [{ value: 'films', label: 'Films' }, { value: 'shows', label: 'Shows' }];

export function FiltersDrawer() {
  const [open, setOpen] = useState(false);
  const [kinds, setKinds] = useState(['films']);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Filters ({kinds.length})</Button>
      <Drawer
        side="left"
        title="Filters"
        open={open}
        onClose={() => setOpen(false)}
        foot={<Button variant="ghost" onClick={() => setKinds([])}>Clear them</Button>}
      >
        <ChoiceGroup label="Kind" kind="checkbox" options={KINDS} value={kinds} onChange={setKinds} />
      </Drawer>
    </>
  );
}
