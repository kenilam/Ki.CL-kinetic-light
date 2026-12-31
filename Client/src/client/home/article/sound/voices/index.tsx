import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Voice } from './voice';

// Constants
import { VOICES } from 'kinetic-light/constants';

const Voices: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrow'
      listStyleType='disc'
    >
      {VOICES.map((context) => {
        return <Voice context={context} key={context} />;
      })}
    </List>
  );
};

export { Voices };
