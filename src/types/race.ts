export type EyeStyle = 'normal' | 'happy' | 'wink' | 'angry' | 'sleepy' | 'star';

export type Accessory =
  | 'glasses'
  | 'sunglasses'
  | 'cap'
  | 'crown'
  | 'bow'
  | 'party-hat'
  | 'scarf'
  | 'chain'
  | 'headphones'
  | 'punk-mohawk'
  | 'cyber-visor'
  | 'raver-headband'
  | 'mustache'
  | 'flower';

export type Pattern = 'none' | 'stripes' | 'spots' | 'gradient' | 'checkered';

export type Decoration = 'blush' | 'star' | 'heart' | 'sparkle' | 'freckles';

export interface CharacterDesign {
  id: string;
  baseColor: string;
  beakColor: string;
  wingColor: string;
  eyeStyle: EyeStyle;
  accessory?: Accessory;
  pattern?: Pattern;
  outline: string;
  decoration?: Decoration;
}

export interface RaceParticipant {
  id: string;
  name: string;
  designId: string;
}

export interface RaceTheme {
  id: string;
  title: string;
  characterType: string;
  trackType: string;
  characterDesigns: CharacterDesign[];
}

export interface FinishResult {
  participantId: string;
  rank: number;
}

export type AppPhase = 'setup' | 'racing' | 'finished';

export interface PersistedState {
  themeId: string;
  participants: RaceParticipant[];
  namesText: string;
}
