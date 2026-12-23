import { useCallback } from 'react';

// Routes
import { useLocation, useParams, type LinkProps } from 'design/router';

// API
import type { Kicl_KineticLightSongsQuery } from 'kinetic-light/generated/graphql';

type Song = Kicl_KineticLightSongsQuery['kineticLightSongs'][number];

// Links between the unit's own pages build on where the host placed it: what it matched, without the `*` it hands down.
const usePathContext = () => {
  const { pathname } = useLocation();
  const { '*': rest = '' } = useParams();
  const base = pathname
    .slice(0, pathname.length - rest.length)
    .replace(/\/$/, '');

  const toPath = useCallback(
    ({ id }: Partial<Pick<Song, 'id'>> = {}): LinkProps['to'] => {
      return id ? `${base}/${id}` : base;
    },
    [base]
  );

  return { toPath };
};

export { usePathContext };
