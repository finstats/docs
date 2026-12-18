// # With a line beside the number

import { Sparkline } from '@/components/ui/sparkline';
import { StatTile, StatTiles } from '@/components/ui/stat-tile';

const WEEKS = [12, 15, 14, 19, 22, 27, 34];

export function PlaysTile() {
  return (
    <StatTiles>
      <StatTile
        label="Plays this week"
        value="34"
        current={34}
        previous={27}
        vsLabel="vs last week"
        spark={<Sparkline values={WEEKS} label="Plays each week, rising from 12 to 34" />}
      />
    </StatTiles>
  );
}
