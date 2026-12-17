import { useState } from 'react';
import { ThemeSwitch, type Theme } from '@/components/ui/theme-switch';

const stored = () => (localStorage.getItem('theme') as Theme | null) ?? 'device';

function wear(theme: Theme) {
  if (theme === 'device') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
}

wear(stored());

export function ThemeSetting() {
  const [theme, setTheme] = useState(stored);

  function choose(next: Theme) {
    wear(next);
    setTheme(next);
  }

  return <ThemeSwitch value={theme} onChange={choose} />;
}
