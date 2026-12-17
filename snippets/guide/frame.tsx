import type { ReactNode } from 'react';
import { IconMotion } from '@/components/ui/animated-icon';
import { Toaster } from '@/components/ui/toast';
import { Tooltip } from '@/components/ui/tooltip';

export function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
      <Tooltip />
      <IconMotion />
    </>
  );
}
