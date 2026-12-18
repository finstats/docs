'use client';

import { Button } from '@/components/ui/button';

export default function Page() {
  return <Button variant="primary" onClick={() => location.reload()}>Read again</Button>;
}
