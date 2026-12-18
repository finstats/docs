// # With a short form
// What is in it may be a function, which is given the one that closes it.

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/field';
import { Popover } from '@/components/ui/popover';

export function GoalPopover() {
  const [hours, setHours] = useState('10');

  return (
    <Popover label="Weekly goal" trigger={<Button>Goal: {hours || 0} h</Button>}>
      {(close) => (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <FormField
            id="goal"
            label="Hours a week"
            inputMode="numeric"
            value={hours}
            onChange={(event) => setHours(event.target.value.replace(/\D/g, ''))}
          />
        </form>
      )}
    </Popover>
  );
}
