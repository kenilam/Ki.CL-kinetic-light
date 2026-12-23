// Hooks
import { useTranslation } from 'design/hooks';

const Words = ({ context }: { context: 'failed' | 'cookies' }) => {
  const { t } = useTranslation('kinetic-light');

  return t('session', { context });
};

export { Words };
