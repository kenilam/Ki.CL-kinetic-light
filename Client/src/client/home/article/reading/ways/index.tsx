import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Way } from './way';

// Constants
import { WAYS } from './constants';

const Ways: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrow'
      listStyleType='disc'
    >
      {WAYS.map((context) => {
        return <Way context={context} key={context} />;
      })}
    </List>
  );
};

export { Ways };
