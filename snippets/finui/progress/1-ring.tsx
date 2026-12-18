// # A ring, and one that cannot say how far
// With `value={null}` it says that it is working, and never guesses a number.

import { ProgressBar, ProgressRing } from '@/components/ui/progress';

export function TwoJobs() {
  return (
    <>
      <ProgressRing label="Sintel" value={0.72} />
      <ProgressBar label="Looking for new titles" value={null} />
    </>
  );
}
