import { motion, PARTS, play, type Part } from '@/components/motion/motion';

/** A badge that counts bounces when its number changes. */
export const count: Part = {
  name: 'count',
  selector: '.fui-badge--count',
  enhance(badge) {
    const watch = new MutationObserver(() => {
      play(badge, [{ scale: 1.3 }, { scale: 1 }], 'snap', { fill: 'none' });
    });
    watch.observe(badge, { characterData: true, childList: true, subtree: true });
    return () => watch.disconnect();
  },
};

motion(document.body, { parts: [...PARTS, count] });
