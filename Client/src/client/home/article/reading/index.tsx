import React, { useMemo } from 'react';

// Components
import { Diagram } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Paragraph, Section } from 'kinetic-light/client/home/article/context';
import { Ways } from './ways';

// Diagrams
import { reading } from './diagrams/reading';

const Reading: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');
  const spec = useMemo(() => {
    return reading(t);
  }, [t]);

  return (
    <Section title={t('article.reading.title')}>
      <Paragraph>{t('article.reading.intro')}</Paragraph>
      <Ways />
      <Paragraph>{t('article.reading.steps')}</Paragraph>
      <Paragraph>{t('article.reading.readers')}</Paragraph>
      <Paragraph>{t('article.reading.bars')}</Paragraph>
      <Paragraph>{t('article.reading.done')}</Paragraph>
      <Diagram spec={spec} />
      <Paragraph>{t('article.reading.chords')}</Paragraph>
      <Paragraph>{t('article.reading.repair')}</Paragraph>
      <Paragraph>{t('article.reading.background')}</Paragraph>
    </Section>
  );
};

export { Reading };
