import { useEffect, useState } from 'react';
import { JumpBar } from '@/components/ui/jump-bar';

const SEASONS = [
  { key: 'season-1', label: 'Season 1', note: '2024' },
  { key: 'season-2', label: 'Season 2', note: '2025', mark: 'Watching' },
  { key: 'season-3', label: 'Season 3', note: '2026' },
];

export function SeasonsPage() {
  const [at, setAt] = useState('season-1');

  // The page was scrolled: the bar says where it is now.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setAt(entry.target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    for (const { key } of SEASONS) seen.observe(document.getElementById(key)!);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <JumpBar
        label="Seasons"
        newer="Season before"
        older="Season after"
        groups={[{ title: 'Low Orbit', items: SEASONS }]}
        value={at}
        onChange={(key) => document.getElementById(key)!.scrollIntoView({ behavior: 'smooth' })}
      />
      {SEASONS.map(({ key, label }) => <section key={key} id={key} style={{ minHeight: '80vh' }}><h2>{label}</h2></section>)}
    </>
  );
}
