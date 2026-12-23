import React from 'react';

// Components
import { Heading, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Allowance } from 'kinetic-light/context';
import { Back } from './back';

const Header: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');

  return (
    <Layout autoFlow='row' gap='narrow' justifyItems='start'>
      <header>
        <Back />
        <Heading dense is='h1' lookLike='display'>
          {t('experiment')}
        </Heading>
        <Text className='kicl-max-inline-size-columns-8' dense is='p'>
          {t('description')}
        </Text>
        <Allowance />
      </header>
    </Layout>
  );
};

export { Header };
