// # One of a list

import { useState } from 'react';
import { ChoiceGroup } from '@/components/ui/choice';

const AUDIENCES = [
  { value: 'me', label: 'Only you' },
  { value: 'household', label: 'Everyone on this server' },
  { value: 'link', label: 'Anyone with the link', help: 'Totals only, a day late.' },
];

export function WhoSeesIt() {
  const [who, setWho] = useState('me');

  return <ChoiceGroup label="Who sees your profile" kind="radio" options={AUDIENCES} value={who} onChange={setWho} />;
}
