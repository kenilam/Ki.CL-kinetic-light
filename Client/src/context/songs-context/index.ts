import { useEffect, useMemo } from 'react';

// API
import { useQuery } from 'api/client';
import {
  Kicl_KineticLightExamplesDocument,
  Kicl_KineticLightSongsDocument,
} from 'kinetic-light/generated/graphql';

// Context
import type { useGenerateContext } from 'kinetic-light/context';

function useSongsContext({
  busy,
}: Pick<ReturnType<typeof useGenerateContext>, 'busy'>) {
  const examples = useQuery(Kicl_KineticLightExamplesDocument, {
    fetchPolicy: 'cache-first',
  });
  const songs = useQuery(Kicl_KineticLightSongsDocument, {
    fetchPolicy: 'cache-and-network',
  });
  const { refetch } = songs;

  useEffect(() => {
    if (!busy) {
      void refetch();
    }
  }, [busy, refetch]);

  return useMemo(() => {
    return {
      examples: examples.data?.kineticLightExamples ?? [],
      songs: songs.data?.kineticLightSongs ?? [],
    };
  }, [examples.data, songs.data]);
}

export { useSongsContext };
