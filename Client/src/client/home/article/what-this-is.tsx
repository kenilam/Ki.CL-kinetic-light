import React from 'react';

// Components
import { Details, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

const WhatThisIs: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');

  return (
    <Details
      heading='h3'
      open
      summary={t('title', { context: 'what_this_is' })}
    >
      <Text is='p'>{t('article.what_this_is.piano')}</Text>
      <Text is='p'>{t('article.what_this_is.idea')}</Text>
      <Text is='p'>{t('article.what_this_is.presence')}</Text>
      <Text is='p'>{t('article.what_this_is.start')}</Text>
      <Text is='p'>
        <Markdown>{t('article.what_this_is.summary')}</Markdown>
      </Text>
      <Text is='p'>{t('article.what_this_is.three')}</Text>
    </Details>
  );
};

export { WhatThisIs };
