import { useCallback } from 'react';

// API
import { useMutation } from 'api/client';
import {
  Kicl_KineticLightArrangeDocument,
  type Kicl_KineticLightReadingQuery,
} from 'kinetic-light/generated/graphql';

// Readers
import { toOutline } from 'kinetic-light/context/outline';
import type { Piece } from 'kinetic-light/context/piece';

const asked = new Map<string, Promise<unknown>>();

function useArrange() {
  const [mutate] = useMutation(Kicl_KineticLightArrangeDocument, {
    fetchPolicy: 'network-only',
  });

  return useCallback(
    (
      song: Pick<
        NonNullable<Kicl_KineticLightReadingQuery['kineticLightReading']>,
        'id' | 'title'
      >,
      piece: Piece
    ) => {
      const known = asked.get(song.id);

      if (known) {
        return known;
      }

      const outline = {
        ...toOutline(piece),
        title: piece.title || song.title,
      };
      const request = mutate({ variables: { id: song.id, outline } });

      asked.set(song.id, request);

      return request;
    },
    [mutate]
  );
}

export { useArrange };
