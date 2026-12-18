// # Several series
// With two or more there is a legend, and the crosshair says every one of them.

import { LineChart } from '@/components/ui/line-chart';

export function PlaysByMonth() {
  return (
    <LineChart
      title="Plays"
      sub="Each month"
      labels={['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']}
      series={[
        { name: 'Films', values: [86, 83, 91, 106, 118, 132] },
        { name: 'Episodes', values: [129, 148, 156, 155, 152, 158] },
      ]}
    />
  );
}
