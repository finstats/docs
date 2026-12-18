// # Days written another way
//
// `format` writes the two fields and the ends of the slider. `parse` is asked first what somebody typed; what it answers
// null to is read in the usual ways, so *5 Oct 2026* still works here.

import { useState } from 'react';
import { RangePicker, type DateSpan } from '@/components/ui/date-range';

const PRESETS = [{ value: 7, label: 'Week' }, { value: 30, label: 'Month' }];

const slashed = (day: string) => day.replaceAll('-', '/');
const unslashed = (text: string) => (/^\d{4}\/\d{2}\/\d{2}$/.test(text) ? text.replaceAll('/', '-') : null);

export function ReportRange() {
  const [range, setRange] = useState<number | DateSpan>({ from: '2026-10-01', to: '2026-10-31' });

  return (
    <RangePicker label="Report" presets={PRESETS} value={range} onChange={setRange} format={slashed} parse={unslashed} />
  );
}
