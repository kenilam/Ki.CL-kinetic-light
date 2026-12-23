import { useCallback } from 'react';

import { CombinedGraphQLErrors } from '@apollo/client';

// Hooks
import { useTranslation } from 'design/hooks';

const REASONS = [
  'arrange',
  'busy',
  'empty',
  'limit',
  'song',
  'too_large',
  'too_soon',
  'type',
] as const;

type Reason = (typeof REASONS)[number];

const isReason = (reason: unknown): reason is Reason => {
  return REASONS.includes(reason as Reason);
};

const useRefusal = () => {
  const { t } = useTranslation('kinetic-light');

  return useCallback(
    (error: unknown): string => {
      const [first] = CombinedGraphQLErrors.is(error) ? error.errors : [];
      const { reason, size } = (first?.extensions ?? {}) as {
        reason?: unknown;
        size?: string;
      };

      return isReason(reason)
        ? t('refusal', { context: reason, size })
        : t('failure', { context: 'unavailable' });
    },
    [t]
  );
};

export { useRefusal };
