import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Beat } from './beat';

// Constants
import { BEATS } from 'kinetic-light/constants';

const Beats: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrow'
      listStyleType='disc'
    >
      {BEATS.map((context) => {
        return <Beat context={context} key={context} />;
      })}
    </List>
  );
};

export { Beats };
