// # Until it is done
// A `sticky` toast waits to be closed, and `toast()` answers the function that closes it.

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

/** Stands in for a request to your server. */
const readLibrary = () => new Promise((done) => setTimeout(done, 3000));

async function readAgain() {
  const dismiss = toast({ text: 'Reading the library…', sticky: true });
  await readLibrary();
  dismiss();
  toast({ text: '12 new titles.', tone: 'good' });
}

export function ReadLibraryButton() {
  return <Button onClick={readAgain}>Read the library</Button>;
}
