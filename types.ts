
export enum PalmonType {
  FIRE = 'Fire',
  WATER = 'Water',
  EARTH = 'Earth',
  ELECTRIC = 'Electric',
}

export interface PalmonStats {
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  stamina: number;
}

export type PalmonRarity = 'UR' | 'SSR' | 'SR' | 'R';
export type PalmonRole = 'Attacker' | 'Defender' | 'Supporter';

export interface Skill {
  id: string;
  name: string;
  description: string;
  type: 'Active' | 'Passive' | 'Ultimate';
  maxLevel: number;
  imageUrl?: string; 
  ascensionEffects?: string[]; 
}

export interface Equipment {
  id: string;
  name: string;
  type: 'Weapon' | 'Armor' | 'Accessory' | 'Helmet';
  level: number;
  stars: number;
  imageUrl: string;
  stats: { label: string; value: string }[];
}

export interface PalmonSpecies {
  id: string;
  name: string;
  type: PalmonType[];
  description: string;
  imageUrl: string;
  baseStats: PalmonStats;
  rarity: PalmonRarity;
  role: PalmonRole;
  skills: Skill[];
  evolvesTo?: string;
  evolvesFrom?: string;
}

export type TraitTier = 'SS' | 'S' | 'A' | 'B';
export type TraitCategory = 'Offensive' | 'Defensive' | 'Production' | 'Timer' | 'Other';

export interface Trait {
  name: string;
  tier: TraitTier;
  category: TraitCategory;
  description: string;
}

export interface OwnedPalmon {
  id: string;
  speciesId: string;
  nickname: string;
  level: number;
  starSegments: number; // 0-25
  cp: number;
  stats: PalmonStats;
  traits: Trait[];
  skillLevels?: Record<string, number>;
  buildingId?: string; // Track assignment in camp
  equipment?: {
      weapon?: Equipment;
      armor?: Equipment;
      accessory?: Equipment;
      helmet?: Equipment;
  };
}

export interface Squad {
  id: number;
  name: string;
  // Index 0-3: Back Row (4 slots)
  // Index 4-6: Front Row (3 slots)
  positions: (string | null)[]; 
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Building {
  id: string;
  name: string;
  level: number;
  imageUrl: string;
  bonuses: string[];
  maxSlots: number;
}

export interface ScanResult {
    file: File;
    status: 'success' | 'failure';
    palmonName?: string;
    reason?: string;
}
