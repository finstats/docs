import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';

const FILMS = ['Agent 327', 'Big Buck Bunny', 'Cosmos Laundromat', 'Sintel', 'Spring', 'Tears of Steel'];

export function FilmChooser() {
  const [open, setOpen] = useState(false);
  const [film, setFilm] = useState('Sintel');
  const chosen = useRef<HTMLLIElement>(null);

  function choose(name: string) {
    setFilm(name);
    setOpen(false);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>{film}</Button>
      <Sheet title="Choose a film" open={open} onClose={() => setOpen(false)} start={chosen}>
        <ul>
          {FILMS.map((name) => (
            <li key={name} ref={name === film ? chosen : undefined}>
              <Button block variant="ghost" aria-current={name === film || undefined} onClick={() => choose(name)}>
                {name}
              </Button>
            </li>
          ))}
        </ul>
      </Sheet>
    </>
  );
}
