// Files
import { toFile } from 'kinetic-light/files';

const DRUMS_URL = toFile('drums/');
const LOFI_URL = toFile('lofi/');

const DRUMS = {
  36: 'kick.m4a',
  38: 'snare.m4a',
  41: 'low-tom.m4a',
  42: 'hat.m4a',
  46: 'open-hat.m4a',
  49: 'crash.m4a',
  50: 'high-tom.m4a',
  51: 'ride.m4a',
};

export { DRUMS, DRUMS_URL, LOFI_URL };
