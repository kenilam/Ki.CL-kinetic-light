import React from 'react';

// Components
import { BackLink, Layout } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Status } from './status';
import { Title } from './title';

// Context
import { useKineticLightContext } from 'kinetic-light/context';

const Header: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');
  const { toPath } = useKineticLightContext();

  return (
    <Layout autoFlow='row' gap='narrowest' justifyItems='start'>
      <header className='kicl-pointer-events-auto'>
        <BackLink
          className='kicl-margin-block-end'
          label={t('experiment')}
          to={toPath()}
        />
        <Title />
        <Status />
      </header>
    </Layout>
  );
};

export { Header };
