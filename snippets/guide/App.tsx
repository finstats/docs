import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Toggle } from '@/components/ui/toggle';

export default function App() {
  const [on, setOn] = useState(true);

  return (
    <Card
      title="Backups"
      sub="Every night at 03:00"
      actions={<Button size="sm" disabled={!on}>Back up now</Button>}
    >
      <Toggle checked={on} onChange={setOn} aria-label="Back up every night" />
    </Card>
  );
}
