// Hooks
import { useTranslation } from 'design/hooks';
import { useRefusal } from 'kinetic-light/context/use-refusal';

// Context
import { usePlayerContext } from 'kinetic-light/client/song/player/context';

const useLine = (): string => {
  const { arranging, error, piece, playbackState, voice } = usePlayerContext();
  const { t } = useTranslation('kinetic-light');
  const refusal = useRefusal();

  let line = t('source', { context: piece.source });

  if (voice === 'wurlitzer') {
    line = t('credit', { context: 'wurlitzer' });
  }

  if (playbackState === 'loading') {
    line = t('status', { context: 'loading' });
  }

  if (arranging) {
    line = t('status', { context: 'arranging' });
  }

  if (error) {
    line = refusal(error);
  }

  if (playbackState === 'failed') {
    line = t('error', { context: 'playback' });
  }

  return line;
};

export { useLine };
