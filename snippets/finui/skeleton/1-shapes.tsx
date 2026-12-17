// # In the shape of what comes
// As many rows and tiles as there will be, so that nothing moves when the answer arrives.

import { Card } from '@/components/ui/card';
import { SkeletonRows, SkeletonTiles } from '@/components/ui/skeleton';

export function DashboardWaiting() {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <SkeletonTiles count={3} three />
      <Card title="Most watched"><SkeletonRows count={4} /></Card>
    </div>
  );
}
