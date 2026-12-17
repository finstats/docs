// # An icon FinUI does not have
// The icons are yours to add to: one more line in `finui/lib/icons.ts`, drawn in a 24 by 24 box, and TypeScript knows its
// name. An SVG of your own in the text's colour sits beside them just as well.

import { Button } from '@/components/ui/button';

export function RecordButton() {
  return (
    <Button>
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <circle cx={12} cy={12} r={9} />
        <circle cx={12} cy={12} r={3} />
      </svg>
      Record
    </Button>
  );
}
