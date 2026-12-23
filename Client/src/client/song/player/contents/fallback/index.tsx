import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Heading, HyperLink, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Status
import { Status404 } from 'design/status';

// Context
import { useKineticLightContext } from 'kinetic-light/context';
import { useSongContext } from 'kinetic-light/client/song/context';

// Constants
import { CLASS_NAME as VIEW } from 'kinetic-light/constants';

const CLASS_NAME = `${VIEW}__player__fallback`;

const FAILURES = {
  NO_MUSIC: 'no_music',
  UNAVAILABLE: 'unavailable',
} as const;

const Fallback: React.FunctionComponent = () => {
  const { song } = useSongContext();
  const { t } = useTranslation('kinetic-light');
  const { toPath } = useKineticLightContext();

  if (!song) {
    return <Status404 />;
  }

  return (
    <article
      className={classNames(
        CLASS_NAME,
        'kicl-margin-inline-auto',
        'kicl-max-inline-size-columns-6',
        'kicl-padding-block-end-frame',
        'kicl-padding-block-start-header',
        'kicl-padding-inline-frame'
      )}
    >
      <Heading dense is='h1' lookLike='display'>
        {t('experiment')}
      </Heading>
      <Text is='p' variant='secondary' className='kicl-margin-block-end'>
        {song.failure
          ? t('failure', { context: FAILURES[song.failure] })
          : t('status', { context: 'waiting' })}
      </Text>
      <HyperLink lookLikeButton to={toPath()}>
        {t('action', { context: 'choose' })}
      </HyperLink>
    </article>
  );
};

export { Fallback };
