// # As a link
// What leads somewhere is a link: with `href` a button is an `<a>`, and opens in a new tab as any other does.

import { Button } from '@/components/ui/button';

export function ReadTheGuide() {
  return <Button variant="primary" href="/guide">Read the guide</Button>;
}
