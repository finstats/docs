// # Busy
// While what it started is under way, it cannot be pressed again, and says so. `busy` alone says "Working…".

import { useState } from 'react';
import { Button } from '@/components/ui/button';

/** Stands in for a request to your server. */
const backUp = () => new Promise((done) => setTimeout(done, 2000));

export function BackUpNow() {
  const [busy, setBusy] = useState(false);

  async function start() {
    setBusy(true);
    await backUp();
    setBusy(false);
  }

  return <Button busy={busy && 'Backing up…'} onClick={start}>Back up now</Button>;
}
