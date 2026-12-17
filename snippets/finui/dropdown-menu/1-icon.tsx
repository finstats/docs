// # An icon alone
// The label is then its name for a screen reader.

import { DropdownMenu } from '@/components/ui/dropdown-menu';

export function RowMenu({ onRemove }: { onRemove?: () => void }) {
  return (
    <DropdownMenu
      iconOnly
      icon="moreHorizontal"
      variant="ghost"
      size="sm"
      label="More for Sintel"
      items={[
        { label: 'Open', icon: 'external', href: '#/sintel' },
        { label: 'Remove', icon: 'trash', danger: true, onSelect: onRemove },
      ]}
    />
  );
}
