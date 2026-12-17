// # How something went
// A `Status` says it in words with an icon, never by its colour alone.

import { Badge, Status } from '@/components/ui/badge';

export function EveryTone() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Status tone="good">Connected</Status>
      <Status tone="warning">Slow to answer</Status>
      <Status tone="critical">Failed</Status>
      <Badge paused>Paused</Badge>
      <Badge dot>Direct play</Badge>
    </div>
  );
}
