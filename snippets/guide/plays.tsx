import { Deal } from '@/components/motion/deal';
import { Odometer } from '@/components/motion/odometer';

export function Plays({ count, titles }: { count: number; titles: string[] }) {
  return (
    <>
      <h2><Odometer value={count.toLocaleString('en')} from="0" /> plays</h2>
      <Deal as="ul">
        {titles.map((title) => <li key={title}>{title}</li>)}
      </Deal>
    </>
  );
}
