// # Several lines
// With `maxLength` it counts what is left to write.

import { useState } from 'react';
import { TextArea } from '@/components/ui/field';

export function NoteField() {
  const [note, setNote] = useState('');

  return (
    <TextArea
      id="note"
      label="A note on this play"
      help="Only you see it."
      maxLength={200}
      value={note}
      onChange={(event) => setNote(event.target.value)}
    />
  );
}
