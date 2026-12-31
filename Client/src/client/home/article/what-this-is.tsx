import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Paragraph, Section } from 'kinetic-light/client/home/article/context';

const WhatThisIs: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');

  return (
    <Section title={t('title', { context: 'what_this_is' })}>
      <Paragraph>{t('article.what_this_is.piano')}</Paragraph>
      <Paragraph>{t('article.what_this_is.idea')}</Paragraph>
      <Paragraph>{t('article.what_this_is.presence')}</Paragraph>
      <Paragraph>{t('article.what_this_is.start')}</Paragraph>
      <Paragraph>{t('article.what_this_is.summary')}</Paragraph>
      <Paragraph>{t('article.what_this_is.three')}</Paragraph>
    </Section>
  );
};

export { WhatThisIs };
