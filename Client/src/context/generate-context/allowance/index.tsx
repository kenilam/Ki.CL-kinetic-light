import React from 'react';

// Components
import {
  Animation,
  Badge,
  BadgeLabel,
  type BadgeProps,
  Skeleton,
} from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useKineticLightContext } from 'kinetic-light/context';

const Allowance: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');
  const { allowance } = useKineticLightContext();

  if (!allowance) {
    return <Skeleton className='kicl-inline-size-md' />;
  }

  const { limit, remaining } = allowance;

  let level: BadgeProps['level'] = 'confirm';

  if (remaining <= limit / 2) {
    level = 'warning';
  }

  if (remaining <= 1) {
    level = 'error';
  }

  return (
    <Animation>
      <Badge level={level} size='small'>
        <BadgeLabel>{t('label', { context: 'allowance' })}</BadgeLabel>
        {t('songs_left', { count: remaining })}
      </Badge>
    </Animation>
  );
};

export { Allowance };
