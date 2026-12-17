// # With its own name and arrows

import { Poster } from '@/components/ui/poster';
import { Shelf } from '@/components/ui/shelf';

const FILMS = ['Big Buck Bunny', 'Sintel', 'Tears of Steel', 'Cosmos Laundromat', 'Elephants Dream', 'Spring', 'Agent 327'];

export function ComingUp() {
  return (
    <Shelf label="Coming up" arrows>
      {FILMS.map((name) => <Poster key={name} name={name} size="md" />)}
    </Shelf>
  );
}
