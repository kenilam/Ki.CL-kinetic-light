import React from 'react';

// API
import { Provider } from 'api/client';

// Notifications
import { Notification, NotificationProvider } from 'notification';

// Routes
import { Route, Router } from 'design/router';

// Hooks
import { useResponsive } from 'design/hooks';

// Experiment
import { KineticLight } from 'kinetic-light/client';

import { Header } from './header';
import { Session, checkSession } from './session';

// On its own the page has no site for a notice to link into, so notices show unlinked.
const resolve = () => {
  return undefined;
};

const App: React.FunctionComponent = () => {
  useResponsive();

  return (
    <Provider>
      <NotificationProvider resolve={resolve}>
        <Session>
          <Header />
          <Router>
            <Route
              path='/*'
              protectedBy={checkSession}
              element={
                <>
                  <KineticLight />
                  <Notification />
                </>
              }
            />
          </Router>
        </Session>
      </NotificationProvider>
    </Provider>
  );
};

export { App };
