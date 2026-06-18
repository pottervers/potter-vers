export interface Spell {
  id: string;
  name: string;
  pronunciation: string;
  type: 'Charm' | 'Transfiguration' | 'Defense Against the Dark Arts'| 'Dark Arts' | 'Healing' | 'Curse';
  description: string;
  effect: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Advanced';
  wandMovement: string; // Description or mini-svg path description
  history: string;
  colorClass: string; // styling glow color prefix
  sparkleColor: string; // hex or tailwind color
}

export type ThemeId = 'immersive' | 'parchment' | 'gryffindor' | 'slytherin' | 'ravenclaw';

export interface SiteTheme {
  id: ThemeId;
  name: string;
  description: string;
  bgClass: string;
  cardClass: string;
  textPrimary: string;
  textSecondary: string;
  accentClass: string;
  accentGlow: string;
  borderClass: string;
  buttonClass: string;
  fontHeading: string;
  fontBody: string;
  houseCrest: string; // SVG or unicode symbol
}
