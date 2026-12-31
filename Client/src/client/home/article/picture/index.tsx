import React, { useMemo } from 'react';

// Components
import { Diagram } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Paragraph, Section } from 'kinetic-light/client/home/article/context';
import { Sources } from './sources';

// Diagrams
import { picture } from './diagrams/picture';

const Picture: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');
  const spec = useMemo(() => {
    return picture(t);
  }, [t]);

  return (
    <Section title={t('article.picture.title')}>
      <Paragraph>{t('article.picture.source')}</Paragraph>
      <Sources />
      <Paragraph>{t('article.picture.engrave')}</Paragraph>
      <Paragraph>{t('article.picture.floor')}</Paragraph>
      <Paragraph>{t('article.picture.line')}</Paragraph>
      <Paragraph>{t('article.picture.balls')}</Paragraph>
      <Paragraph>{t('article.picture.clock')}</Paragraph>
      <Diagram spec={spec} />
      <Paragraph>{t('article.picture.camera')}</Paragraph>
      <Paragraph>{t('article.picture.loop')}</Paragraph>
    </Section>
  );
};

export { Picture };
