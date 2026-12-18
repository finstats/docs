import { usePlay } from '@/components/motion/hooks';

export function Bump() {
  const [box, play] = usePlay<HTMLButtonElement>();

  return (
    <button ref={box} type="button" onClick={() => play([{ scale: 0.9 }, { scale: 1 }], 'drift')}>
      Press me
    </button>
  );
}
