import React from 'react';

// Routes
import { useMatches } from 'design/router';

// The host puts the back link on the route it places the page under, as React Router's breadcrumbs do, so the unit
// knows neither its parent's address nor its words.
type Handle = { back?: (props: { className?: string }) => React.ReactNode };

const Back: React.FunctionComponent = () => {
  const back = useMatches()
    .map(({ handle }) => {
      return (handle as Handle | undefined)?.back;
    })
    .findLast(Boolean);

  if (!back) {
    return null;
  }

  return back({});
};

export { Back };
