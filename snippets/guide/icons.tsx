import { useState } from 'react';
import { AnimatedIcon } from '@/components/ui/animated-icon';
import { Icon } from '@/components/ui/icon';

export function ThreeWays() {
  const [reading, setReading] = useState(false);

  return (
    <>
      <Icon name="heart" size={20} />                               {/* as it stands */}
      <AnimatedIcon name="download" size={20} />                    {/* in a loop */}
      <AnimatedIcon name="bell" size={20} play="hover" />           {/* once each time it is pointed at */}
      <button type="button" onClick={() => setReading(!reading)}>
        <AnimatedIcon name="refresh" play="hover" busy={reading} /> {/* turning for as long as busy is true */}
        Read again
      </button>
    </>
  );
}
