// # One of several

import { useState } from 'react';
import { ChipChoice } from '@/components/ui/chip';

export function RangeChoice() {
  const [days, setDays] = useState(30);

  return (
    <ChipChoice
      label="Range"
      value={days}
      onChange={setDays}
      options={[{ value: 7, label: 'A week' }, { value: 30, label: 'A month' }, { value: 365, label: 'A year' }]}
    />
  );
}
