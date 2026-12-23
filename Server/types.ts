const values = <T extends Record<string, string>>(map: T) => {
  return map;
};

export const KineticLightVoice = values({
  Grand: 'GRAND',
  Sixteen: 'SIXTEEN',
  Upright: 'UPRIGHT',
  Wurlitzer: 'WURLITZER',
  Synth: 'SYNTH',
} as const);
export type KineticLightVoice =
  (typeof KineticLightVoice)[keyof typeof KineticLightVoice];

export const KineticLightBeat = values({
  None: 'NONE',
  Kit: 'KIT',
  Lofi: 'LOFI',
  Percussion: 'PERCUSSION',
  Linndrum: 'LINNDRUM',
  Machine: 'MACHINE',
} as const);
export type KineticLightBeat =
  (typeof KineticLightBeat)[keyof typeof KineticLightBeat];

export const KineticLightSource = values({
  Sheet: 'SHEET',
  File: 'FILE',
} as const);
export type KineticLightSource =
  (typeof KineticLightSource)[keyof typeof KineticLightSource];

export const KineticLightStatus = values({
  Reading: 'READING',
  Ready: 'READY',
  Failed: 'FAILED',
} as const);
export type KineticLightStatus =
  (typeof KineticLightStatus)[keyof typeof KineticLightStatus];

export const KineticLightStage = values({
  Notes: 'NOTES',
  Chords: 'CHORDS',
} as const);
export type KineticLightStage =
  (typeof KineticLightStage)[keyof typeof KineticLightStage];

export interface KineticLightPattern {
  kick: string;
  snare: string;
  hat: string;
  openHat: string;
  ride: string;
  lowTom: string;
  highTom: string;
}

export interface KineticLightSection {
  from: number;
  to: number;
  pattern: KineticLightPattern | null;
  fill: KineticLightPattern | null;
  crash: boolean;
}

export interface KineticLightArrangement {
  voice: KineticLightVoice;
  beat: KineticLightBeat;
  zoom: number;
  hue: number;
  glow: number;
  steps: number;
  sections: KineticLightSection[];
}

export interface KineticLightChord {
  bar: number;
  beat: number;
  symbol: string;
}

export interface KineticLightRepeat {
  start: number;
  end: number;
}

export interface KineticLightOctaveShift {
  start: number;
  end: number;
  octaves: number;
}
