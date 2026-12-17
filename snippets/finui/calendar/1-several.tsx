// # Several days

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';

export function FilmNights() {
  const [nights, setNights] = useState(['2026-10-09', '2026-10-16']);

  return (
    <>
      <Calendar mode="multiple" limit={4} min="2026-10-01" max="2026-10-31" value={nights} onChange={setNights} />
      <p>{nights.length} of 4 film nights this month.</p>
    </>
  );
}
