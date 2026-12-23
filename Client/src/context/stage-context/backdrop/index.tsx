import React from 'react';

// Libraries
import classNames from 'classnames';

// Three
import { Canvas } from 'kinetic-light/three';

// Context
import { Scene } from 'kinetic-light/context';

// Hooks
import { useResponsive } from 'design/hooks';

// Partials
import { Lens } from './lens';

// Constants
import { CLASS_NAME as VIEW } from 'kinetic-light/constants';

const CLASS_NAME = `${VIEW}__backdrop`;

const Backdrop: React.FunctionComponent = () => {
  const { prefersReducedMotion: still } = useResponsive();

  return (
    <Canvas
      aria-hidden
      camera={{ far: 400, fov: 50, near: 0.05 }}
      className={classNames(
        CLASS_NAME,
        'kicl-block-size-full',
        'kicl-inline-size-full',
        'kicl-inset-0',
        'kicl-pointer-events-none',
        'kicl-position-absolute'
      )}
      dpr={[1, 2]}
      frameloop={still ? 'demand' : 'always'}
      gl={{ antialias: true }}
    >
      <Lens />
      <Scene />
    </Canvas>
  );
};

export { Backdrop };
