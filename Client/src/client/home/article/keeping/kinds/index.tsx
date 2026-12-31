import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Kind } from './kind';

// Constants
import { KINDS } from './constants';

const Kinds: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrow'
      listStyleType='disc'
    >
      {KINDS.map((context) => {
        return <Kind context={context} key={context} />;
      })}
    </List>
  );
};

export { Kinds };
