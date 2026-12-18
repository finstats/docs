// # A chart, or its table
// `ChartCard` holds both, with a button that goes from one to the other.

import { BarChart } from '@/components/ui/bar-chart';
import { ChartCard } from '@/components/ui/card';
import { ChartTable } from '@/components/ui/data-table';

const DAYS = [{ day: 'Fri', plays: 22 }, { day: 'Sat', plays: 31 }, { day: 'Sun', plays: 27 }];

export function WeekendCard() {
  return (
    <ChartCard
      title="Plays this weekend"
      chart={
        <BarChart
          title="Plays"
          categories={DAYS.map(({ day }) => day)}
          series={[{ name: 'Plays', values: DAYS.map(({ plays }) => plays) }]}
        />
      }
      table={
        <ChartTable
          rows={DAYS}
          rowKey={({ day }) => day}
          columns={[
            { key: 'day', header: 'Day', cell: ({ day }) => day },
            { key: 'plays', header: 'Plays', align: 'right', cell: ({ plays }) => plays },
          ]}
        />
      }
    />
  );
}
