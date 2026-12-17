// # One thumb
// `format` says the value in words, on the screen and to a screen reader.

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';

export function ShortestPlay() {
  const [minutes, setMinutes] = useState(5);

  return (
    <Slider
      label="Leave out plays shorter than"
      min={0}
      max={30}
      step={5}
      format={(value) => `${value} min`}
      value={minutes}
      onChange={setMinutes}
    />
  );
}
