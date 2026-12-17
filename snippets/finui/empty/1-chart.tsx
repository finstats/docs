// # In a chart's place

import { Card } from '@/components/ui/card';
import { EmptyChart } from '@/components/ui/empty';

export function QuietWeek() {
  return <Card title="Plays this week"><EmptyChart>Nobody has watched anything yet this week.</EmptyChart></Card>;
}
