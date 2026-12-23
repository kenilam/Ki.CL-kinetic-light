import { useMemo } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Constants
import { START } from './interstellar';

const toClock = (still: boolean) => {
  let began: number | null = null;

  return () => {
    if (still) {
      return START;
    }

    began ??= performance.now();

    return START + (performance.now() - began) / 1000;
  };
};

const useClock = () => {
  const { prefersReducedMotion: still } = useResponsive();

  return useMemo(() => {
    return toClock(still);
  }, [still]);
};

export { useClock };
