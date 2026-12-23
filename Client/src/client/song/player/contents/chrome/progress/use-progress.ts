import { useEffect, useMemo, useState } from 'react';

// Readers
import { lengthOf } from 'kinetic-light/context';

// Song
import { clock } from 'kinetic-light/client/song/clock';
import { useSongContext } from 'kinetic-light/client/song/context';

// Context
import { usePlayerContext } from 'kinetic-light/client/song/player/context';

const TICK_MS = 250;

const useProgress = () => {
  const { piece } = useSongContext();
  const { playbackState, seek } = usePlayerContext();
  const length = useMemo(() => {
    return Math.floor(lengthOf(piece));
  }, [piece]);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const read = () => {
      return setElapsed(Math.min(length, Math.max(0, Math.floor(clock()))));
    };

    read();

    if (playbackState !== 'playing') {
      return;
    }

    const timer = window.setInterval(read, TICK_MS);

    return () => {
      return window.clearInterval(timer);
    };
  }, [length, playbackState]);

  const move = (seconds: number) => {
    seek(seconds);
    setElapsed(seconds);
  };

  return { elapsed, length, move, playbackState };
};

export { useProgress };
