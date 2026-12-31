import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Source } from './source';

// Constants
import { SOURCES } from './constants';

const Sources: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrow'
      listStyleType='disc'
    >
      {SOURCES.map((context) => {
        return <Source context={context} key={context} />;
      })}
    </List>
  );
};

export { Sources };
