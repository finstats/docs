// # On or off, one by one
// Each `ChipToggle` is a filter of its own, whatever the others are.

import { useState } from 'react';
import { ChipSet, ChipToggle } from '@/components/ui/chip';

const GENRES = ['Animation', 'Comedy', 'Fantasy', 'Science fiction'];

export function GenreFilter() {
  const [chosen, setChosen] = useState<string[]>(['Animation']);

  return (
    <ChipSet>
      {GENRES.map((genre) => (
        <ChipToggle
          key={genre}
          pressed={chosen.includes(genre)}
          onChange={(on) => setChosen(on ? [...chosen, genre] : chosen.filter((other) => other !== genre))}
        >
          {genre}
        </ChipToggle>
      ))}
    </ChipSet>
  );
}
