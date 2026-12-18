import { useRef, useState } from 'react';
import { SheetHandle, useSheetDrag } from '@/components/ui/sheet';
import './queue-sheet.css';

export function QueueSheet({ onClose }: { onClose: () => void }) {
  const sheet = useRef<HTMLDivElement>(null);
  const [tall, setTall] = useState(false);
  const { handle, className, style } = useSheetDrag(sheet, {
    onTap: () => setTall(!tall),
    onUp: () => setTall(true),   // only for a sheet that can grow; left out, it gives a little and goes back
    onDown: onClose,             // flicked down, or let go past half its height
  });

  return (
    <div ref={sheet} className={`queue-sheet ${tall ? 'is-tall' : ''} ${className || ''}`} style={style}>
      <SheetHandle {...handle} aria-label={tall ? 'Show less' : 'Show more'} />
      <p>Up next: Tears of Steel.</p>
    </div>
  );
}
