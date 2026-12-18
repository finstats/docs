// # That picks what is shown below

import { useState } from 'react';
import { StatTileButton, StatTiles } from '@/components/ui/stat-tile';

const PROBLEMS = [
  { key: 'poster', label: 'No poster', titles: ['Agent 327', 'Caminandes'] },
  { key: 'subtitles', label: 'No subtitles', titles: ['Sintel'] },
];

export function LibraryProblems() {
  const [shown, setShown] = useState('poster');

  return (
    <>
      <StatTiles>
        {PROBLEMS.map(({ key, label, titles }) => (
          <StatTileButton
            key={key}
            label={label}
            value={String(titles.length)}
            pressed={shown === key}
            onClick={() => setShown(key)}
          />
        ))}
      </StatTiles>
      <p>{PROBLEMS.find(({ key }) => key === shown)?.titles.join(', ')}</p>
    </>
  );
}
