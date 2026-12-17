// # In each tone
// `toast()` is a plain function: call it from an event, a request's answer, anywhere. The app draws one `<Toaster />`.

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

export function SayIt() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button onClick={() => toast({ text: 'The library is being read.' })}>Info</Button>
      <Button onClick={() => toast({ text: 'The backup was written.', tone: 'good' })}>Good</Button>
      <Button onClick={() => toast({ text: 'The disk is nearly full.', tone: 'warning' })}>Warning</Button>
      <Button onClick={() => toast({ text: 'The backup could not be written.', tone: 'critical' })}>Critical</Button>
    </div>
  );
}
