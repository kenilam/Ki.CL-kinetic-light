import React from 'react';

// Components
import { MoreLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { ARTICLE_ID } from 'kinetic-light/client/home/constants';

const More: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');

  return (
    <MoreLink
      className='kicl-margin-inline-auto'
      label={t('title', { context: 'how_it_was_made' })}
      to={`#${ARTICLE_ID}`}
    />
  );
};

export { More };
