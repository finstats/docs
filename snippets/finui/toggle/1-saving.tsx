// # When saving fails
// A switch acts at once. If the server says no, put it back, and say why.

import { useState } from 'react';
import { toast } from '@/components/ui/toast';
import { Toggle } from '@/components/ui/toggle';

/** Stands in for a request to your server, which refuses it. */
const save = (_on: boolean) => Promise.reject(new Error('You may not change this.'));

export function MailSetting() {
  const [on, setOn] = useState(false);

  async function change(next: boolean) {
    setOn(next);
    try {
      await save(next);
    } catch (error) {
      setOn(!next);
      toast({ text: (error as Error).message, tone: 'critical' });
    }
  }

  return <Toggle checked={on} onChange={change} aria-label="Mail me about new titles" />;
}
