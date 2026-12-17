// # With a form
// Enter in the field sends it, the field has the focus as the dialog opens, and Esc or a press outside gives up.

import { useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';

export function RenameList() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Friday evening');
  const [draft, setDraft] = useState(name);
  const field = useRef<HTMLInputElement>(null);

  function edit() {
    setDraft(name);
    setOpen(true);
  }

  function save(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setName(draft.trim());
    setOpen(false);
  }

  return (
    <>
      <Button onClick={edit}>Rename “{name}”</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Rename the list" initialFocus={field}>
        <form onSubmit={save} style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
          <FormField
            id="list-name"
            label="Name"
            ref={field}
            error={draft.trim() ? '' : 'It needs a name.'}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button type="submit" variant="primary">Save</Button>
        </form>
      </Modal>
    </>
  );
}
