import React, { useMemo } from 'react';

// Components
import { Diagram } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Paragraph, Section } from 'kinetic-light/client/home/article/context';
import { Sources } from './sources';
import { Beats } from './beats';
import { Voices } from './voices';

// Diagrams
import { beat } from './diagrams/beat';
import { sound } from './diagrams/sound';

const Sound: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');
  const specs = useMemo(() => {
    return { beat: beat(t), sound: sound(t) };
  }, [t]);

  return (
    <Section title={t('article.sound.title')}>
      <Paragraph>{t('article.sound.voices')}</Paragraph>
      <Voices />
      <Paragraph>{t('article.sound.drums')}</Paragraph>
      <Beats />
      <Paragraph>{t('article.sound.arrange')}</Paragraph>
      <Diagram spec={specs.sound} />
      <Paragraph>{t('article.sound.once')}</Paragraph>
      <Paragraph>{t('article.sound.beat')}</Paragraph>
      <Sources />
      <Diagram spec={specs.beat} />
      <Paragraph>{t('article.sound.answers')}</Paragraph>
    </Section>
  );
};

export { Sound };
