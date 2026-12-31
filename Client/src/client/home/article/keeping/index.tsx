import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Paragraph, Section } from 'kinetic-light/client/home/article/context';
import { Kinds } from './kinds';

const Keeping: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');

  return (
    <Section title={t('title', { context: 'privacy' })}>
      <Paragraph>{t('article.keeping.intro')}</Paragraph>
      <Kinds />
      <Paragraph>{t('article.keeping.days')}</Paragraph>
    </Section>
  );
};

export { Keeping };
