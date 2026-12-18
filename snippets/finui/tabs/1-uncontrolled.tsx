// # That keep the choice themselves
// Leave `value` out, and the tabs remember it. A panel given as a function is drawn when its tab is opened.

import { Tabs } from '@/components/ui/tabs';

export function PersonTabs() {
  return (
    <Tabs
      label="alice"
      defaultValue="activity"
      tabs={[
        { key: 'activity', label: 'Activity', panel: <p>Sintel, on Friday evening.</p> },
        { key: 'list', label: 'Watchlist', count: 3, panel: () => <p>Spring, Agent 327 and Caminandes.</p> },
        { key: 'notes', label: 'Notes', disabled: true, panel: null },
      ]}
    />
  );
}
