import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Paragraph, Section } from 'kinetic-light/client/home/article/context';

const Tracking: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');

  return (
    <Section title={t('article.tracking.title')}>
      <Paragraph>{t('article.tracking.session')}</Paragraph>
      <Paragraph>{t('article.tracking.allowance')}</Paragraph>
    </Section>
  );
};

export { Tracking };
