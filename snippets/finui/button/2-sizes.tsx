// # Sizes
// Small beside a card's title or in a table, large for the one thing a page asks for.

import { Button } from '@/components/ui/button';

export function ThreeSizes() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Button size="sm">Small</Button>
      <Button>Regular</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
