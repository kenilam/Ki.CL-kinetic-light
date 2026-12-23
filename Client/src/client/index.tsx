import React from 'react';

// Routes
import { Navigate, Route, Routes } from 'design/router';

// Context
import { KineticLightProvider } from 'kinetic-light/context';

// Views
import { Home } from './home';
import { Song } from './song';

// Ki.CL loads it by this name, and mounts it wherever it likes.
const KineticLight: React.FunctionComponent = () => {
  return (
    <KineticLightProvider>
      <Routes>
        {Home}
        {Song}
        <Route path='*' element={<Navigate replace to='..' />} />
      </Routes>
    </KineticLightProvider>
  );
};

export { KineticLight };
