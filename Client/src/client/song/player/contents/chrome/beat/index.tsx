import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import {
  ListItem,
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from 'design/components';

// API
import type { KineticLightBeat } from 'kinetic-light/generated/graphql';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { usePlayerContext } from 'kinetic-light/client/song/player/context';

// Hooks
import { useSave } from 'kinetic-light/client/song/player/use-save';

// Partials
import { Option } from './option';

// Constants
import { BEATS } from 'kinetic-light/constants';

const Beat: React.FunctionComponent = () => {
  const save = useSave();
  const player = usePlayerContext();
  const { t } = useTranslation('kinetic-light');

  return (
    <ListItem>
      <Select
        aria-label={t('label', { context: 'beat' })}
        inline
        onValueChange={(value) => {
          return save('beat', value.toUpperCase() as KineticLightBeat);
        }}
        value={player.beat}
      >
        <SelectTrigger>
          <Tb.TbWaveSine aria-hidden />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {BEATS.map((beat) => {
            return <Option beat={beat} key={beat} />;
          })}
        </SelectContent>
      </Select>
    </ListItem>
  );
};

export { Beat };
