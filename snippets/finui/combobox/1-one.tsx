// # One of a long list
// The field narrows it as you type. Every component that holds a value takes `defaultValue` when the page has no need to
// know it at every moment.

import { Combobox } from '@/components/ui/combobox';

const FILMS = ['Agent 327', 'Big Buck Bunny', 'Caminandes', 'Cosmos Laundromat', 'Elephants Dream', 'Sintel', 'Spring'];

export function FilmPicker() {
  return (
    <Combobox
      label="Film"
      allLabel="Any film"
      iconName="film"
      options={FILMS.map((name) => ({ value: name, label: name }))}
      defaultValue="Sintel"
    />
  );
}
