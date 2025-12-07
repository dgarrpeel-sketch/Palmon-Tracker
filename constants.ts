

import { PalmonSpecies, PalmonType, Trait, Skill } from './types';

// Helper to create generic skills for Palmon that don't have specific ones yet
const GENERIC_SKILLS: Skill[] = [
    {
        id: 'gen_atk',
        name: 'Basic Strike',
        description: 'Deals 100% damage to a single target.',
        type: 'Active',
        maxLevel: 10,
        imageUrl: 'https://picsum.photos/seed/skill1/100/100'
    },
    {
        id: 'gen_def',
        name: 'Defensive Stance',
        description: 'Increases Defense by 15% for 5 seconds.',
        type: 'Active',
        maxLevel: 10,
        imageUrl: 'https://picsum.photos/seed/skill2/100/100'
    },
    {
        id: 'gen_pass',
        name: 'Inner Strength',
        description: 'Passive: Increases max HP by 5%.',
        type: 'Passive',
        maxLevel: 5,
        imageUrl: 'https://picsum.photos/seed/skill3/100/100'
    }
];

export const PALMON_SPECIES: PalmonSpecies[] = [
  // --- FIRE ---
  {
    id: '401',
    name: 'Embergeist',
    type: [PalmonType.FIRE],
    description: 'A vengeful spirit formed from the ashes of ancient bonfires. It phases through attacks and burns enemies from within.',
    imageUrl: 'https://picsum.photos/seed/embergeist/200/200',
    baseStats: { hp: 60, attack: 115, defense: 45, speed: 105, stamina: 85 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '402',
    name: 'Escarffier',
    type: [PalmonType.FIRE],
    description: 'A massive snail carrying a shell of molten rock. It leaves a trail of scorching lava that damages anyone who crosses it.',
    imageUrl: 'https://picsum.photos/seed/escarffier/200/200',
    baseStats: { hp: 110, attack: 70, defense: 125, speed: 30, stamina: 95 },
    rarity: 'UR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '403',
    name: 'Revontulet',
    type: [PalmonType.FIRE],
    description: 'A celestial fox whose nine tails paint the sky with spectral fire. Its presence inspires allies and terrifies foes.',
    imageUrl: 'https://picsum.photos/seed/revontulet/200/200',
    baseStats: { hp: 80, attack: 110, defense: 60, speed: 120, stamina: 100 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '404',
    name: 'Hoofrit',
    type: [PalmonType.FIRE],
    description: 'A demonic ram with horns heated to melting temperatures. It charges headfirst, shattering armor and searing flesh.',
    imageUrl: 'https://picsum.photos/seed/hoofrit/200/200',
    baseStats: { hp: 90, attack: 105, defense: 80, speed: 85, stamina: 110 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '405',
    name: 'Magmolin',
    type: [PalmonType.FIRE],
    description: 'A pangolin with scales made of cooling obsidian. When struck, it releases bursts of superheated gas.',
    imageUrl: 'https://picsum.photos/seed/magmolin/200/200',
    baseStats: { hp: 100, attack: 85, defense: 115, speed: 50, stamina: 90 },
    rarity: 'UR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '406',
    name: 'Blazeal',
    type: [PalmonType.FIRE],
    description: 'A sleek, playful seal that swims through magma as easily as water. It launches fireballs with surprising accuracy.',
    imageUrl: 'https://picsum.photos/seed/blazeal/200/200',
    baseStats: { hp: 75, attack: 100, defense: 65, speed: 110, stamina: 105 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  // New Fire SSR/SR
  {
    id: '410',
    name: 'Vulcanid',
    type: [PalmonType.FIRE],
    description: 'A spider-like construct forged in the heart of a volcano. It traps foes in webs of molten silk.',
    imageUrl: 'https://picsum.photos/seed/vulcanid/200/200',
    baseStats: { hp: 85, attack: 90, defense: 75, speed: 65, stamina: 90 },
    rarity: 'SSR',
    role: 'Supporter',
    skills: GENERIC_SKILLS
  },
  {
    id: '411',
    name: 'Incineraptor',
    type: [PalmonType.FIRE],
    description: 'A prehistoric predator revived by magical fire. It hunts in packs and overwhelms enemies with scorching speed.',
    imageUrl: 'https://picsum.photos/seed/incineraptor/200/200',
    baseStats: { hp: 70, attack: 100, defense: 55, speed: 105, stamina: 80 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '412',
    name: 'Wyvierno',
    type: [PalmonType.FIRE],
    description: 'A lesser dragon that breathes continuous streams of fire, turning the battlefield into a sea of flames.',
    imageUrl: 'https://picsum.photos/seed/wyvierno/200/200',
    baseStats: { hp: 80, attack: 95, defense: 65, speed: 85, stamina: 95 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '413',
    name: 'Emboa',
    type: [PalmonType.FIRE],
    description: 'A constrictor snake with scales as hot as coals. It wraps around enemies, slowly burning away their will to fight.',
    imageUrl: 'https://picsum.photos/seed/emboa/200/200',
    baseStats: { hp: 60, attack: 80, defense: 50, speed: 75, stamina: 70 },
    rarity: 'SR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },

  // --- WATER ---
  {
    id: '109',
    name: 'Oneirina',
    type: [PalmonType.WATER],
    description: 'A celestial-oceanic entity with wings of pure current. The evolved form of Lucidina, it possesses unmatched combat capabilities.',
    imageUrl: 'https://picsum.photos/seed/oneirina/400/600',
    baseStats: { hp: 90, attack: 110, defense: 60, speed: 95, stamina: 100 },
    rarity: 'UR',
    role: 'Attacker',
    evolvesFrom: '101',
    skills: [
        {
            id: 'phantasm',
            name: 'Phantasm',
            description: 'Launches an orb of dream power, dealing 497.62% -> 502.72% damage to a single enemy.',
            type: 'Active',
            maxLevel: 30,
            imageUrl: 'https://picsum.photos/seed/phantasm/100/100',
            ascensionEffects: [
                'Damage +30%',
                'Damage +70%',
                'Damage +120%',
                'Damage +185%',
                'Damage +270%'
            ]
        },
        {
            id: 'torment',
            name: 'Torment',
            description: 'Pulls an enemy into a dream for 3s. When the dream shatters, deals 7174.97% -> 7262.44% damage to that enemy.',
            type: 'Ultimate',
            maxLevel: 30,
            imageUrl: 'https://picsum.photos/seed/torment/100/100',
            ascensionEffects: [
                'Damage +30%',
                'Damage +70%',
                'Damage +120%',
                'Damage +185%',
                'Damage +270%'
            ]
        },
        {
            id: 'dream_shadow',
            name: 'Dream Shadow',
            description: 'Gains +28.28% -> 28.63% Crit Rate while in combat.',
            type: 'Passive',
            maxLevel: 30,
            imageUrl: 'https://picsum.photos/seed/dreamshadow/100/100',
            ascensionEffects: [
                'Crit Rate +2%',
                'Crit Rate +4%',
                'Crit Rate +6%',
                'Crit Rate +8%',
                'Crit Rate +10%'
            ]
        },
        {
            id: 'eternal_dream',
            name: 'Eternal Dream',
            description: 'Enemies hit by a Rage Skill take 20% increased damage for 10s.',
            type: 'Passive',
            maxLevel: 10,
            imageUrl: 'https://picsum.photos/seed/eternaldream/100/100'
        },
        {
            id: 'promising',
            name: 'Promising',
            description: 'Gains +20% Total Attack, Defense, and HP.',
            type: 'Passive',
            maxLevel: 10,
            imageUrl: 'https://picsum.photos/seed/promising/100/100'
        }
    ]
  },
  {
    id: '101',
    name: 'Lucidina',
    type: [PalmonType.WATER],
    description: 'A mystical entity resembling a glowing jellyfish with DNA-strand tentacles. It can rewrite memories and evolves into Oneirina.',
    imageUrl: 'https://picsum.photos/seed/lucidna/200/200',
    baseStats: { hp: 60, attack: 95, defense: 50, speed: 70, stamina: 110 },
    rarity: 'UR',
    role: 'Attacker',
    evolvesTo: '109',
    skills: GENERIC_SKILLS
  },
  {
    id: '102',
    name: 'Ninjump',
    type: [PalmonType.WATER],
    description: 'A bipedal frog warrior specialized in aquatic stealth. It strikes from the mist with devastating water clones.',
    imageUrl: 'https://picsum.photos/seed/ninjump/200/200',
    baseStats: { hp: 65, attack: 95, defense: 55, speed: 105, stamina: 90 },
    rarity: 'UR',
    role: 'Attacker',
    evolvesTo: '120',
    skills: GENERIC_SKILLS
  },
  {
    id: '120',
    name: 'Bufonobi',
    type: [PalmonType.WATER],
    description: 'The evolved form of Ninjump. A master ninja toad that manipulates water pressure to crush foes. Its speed is imperceptible to the naked eye.',
    imageUrl: 'https://picsum.photos/seed/bufonobi/200/200',
    baseStats: { hp: 85, attack: 115, defense: 75, speed: 120, stamina: 100 },
    rarity: 'UR',
    role: 'Attacker',
    evolvesFrom: '102',
    skills: GENERIC_SKILLS
  },
  {
    id: '104',
    name: 'Regalion',
    type: [PalmonType.WATER],
    description: 'A majestic sea-lion monarch with a mane of tidal foam. Its roar commands the ocean currents to crush enemies.',
    imageUrl: 'https://picsum.photos/seed/regalion/200/200',
    baseStats: { hp: 85, attack: 90, defense: 75, speed: 65, stamina: 100 },
    rarity: 'UR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '105',
    name: 'Dolphriend',
    type: [PalmonType.WATER],
    description: 'A highly intelligent benevolent spirit. It uses healing bubbles to restore the stamina and health of its squad.',
    imageUrl: 'https://picsum.photos/seed/dolphriend/200/200',
    baseStats: { hp: 95, attack: 45, defense: 60, speed: 90, stamina: 130 },
    rarity: 'UR',
    role: 'Supporter',
    skills: GENERIC_SKILLS
  },
  {
    id: '106',
    name: 'Fingenue',
    type: [PalmonType.WATER],
    description: 'An elegant, fish-like duelist with shimmering scales. Its beauty distracts foes before a swift hydro-slash.',
    imageUrl: 'https://picsum.photos/seed/fingenue/200/200',
    baseStats: { hp: 60, attack: 105, defense: 50, speed: 95, stamina: 85 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '107',
    name: 'Gnashley',
    type: [PalmonType.WATER],
    description: 'A terrifying deep-sea predator with reinforced jaws. It can crunch through the toughest defenses with ease.',
    imageUrl: 'https://picsum.photos/seed/gnashley/200/200',
    baseStats: { hp: 80, attack: 110, defense: 70, speed: 60, stamina: 90 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '108',
    name: 'Glacewing',
    type: [PalmonType.WATER],
    description: 'A majestic avian composed of ice and water. It rains down freezing droplets that slow and damage enemies.',
    imageUrl: 'https://picsum.photos/seed/glacewing/200/200',
    baseStats: { hp: 70, attack: 100, defense: 60, speed: 110, stamina: 80 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  // New Water SSR/SR
  {
    id: '110',
    name: 'Squeezel',
    type: [PalmonType.WATER],
    description: 'A slippery weasel that creates water slides to move around the battlefield at high speeds, confusing enemies.',
    imageUrl: 'https://picsum.photos/seed/squeezel/200/200',
    baseStats: { hp: 55, attack: 85, defense: 45, speed: 110, stamina: 90 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '111',
    name: 'Maximito',
    type: [PalmonType.WATER],
    description: 'A giant hermit crab using a sunken treasure chest as a shell. It offers excellent protection and occasionally finding gold.',
    imageUrl: 'https://picsum.photos/seed/maximito/200/200',
    baseStats: { hp: 95, attack: 60, defense: 100, speed: 30, stamina: 85 },
    rarity: 'SSR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '112',
    name: 'Snowkami',
    type: [PalmonType.WATER],
    description: 'A mystical wolf spirit that runs on water and freezes the surface with every step, creating hazardous terrain.',
    imageUrl: 'https://picsum.photos/seed/snowkami/200/200',
    baseStats: { hp: 70, attack: 95, defense: 55, speed: 90, stamina: 80 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '113',
    name: 'Platyputz',
    type: [PalmonType.WATER],
    description: 'A quirky, venomous brawler that looks harmless until it unleashes a flurry of poisonous kicks.',
    imageUrl: 'https://picsum.photos/seed/platyputz/200/200',
    baseStats: { hp: 80, attack: 80, defense: 70, speed: 60, stamina: 95 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '114',
    name: 'Meowdame',
    type: [PalmonType.WATER],
    description: 'An aristocratic feline that manipulates water into elegant shapes. She heals allies with soothing mists.',
    imageUrl: 'https://picsum.photos/seed/meowdame/200/200',
    baseStats: { hp: 65, attack: 50, defense: 60, speed: 85, stamina: 110 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '115',
    name: 'Auktyke',
    type: [PalmonType.WATER],
    description: 'A small, energetic seabird still learning to fly. It zips through the water like a torpedo.',
    imageUrl: 'https://picsum.photos/seed/auktyke/200/200',
    baseStats: { hp: 50, attack: 75, defense: 40, speed: 95, stamina: 70 },
    rarity: 'SR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },

  // --- ELECTRIC ---
  {
    id: '103',
    name: 'Barkplug',
    type: [PalmonType.ELECTRIC],
    description: 'A hyperactive canine with a spark-plug tail. It generates immense static energy by running in circles.',
    imageUrl: 'https://picsum.photos/seed/barkplug/200/200',
    baseStats: { hp: 75, attack: 85, defense: 60, speed: 115, stamina: 100 },
    rarity: 'UR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '201',
    name: 'Thundertooth',
    type: [PalmonType.ELECTRIC],
    description: 'A saber-toothed beast whose fangs conduct pure lightning. Its roar sounds like rolling thunder.',
    imageUrl: 'https://picsum.photos/seed/thundertooth/200/200',
    baseStats: { hp: 85, attack: 120, defense: 65, speed: 95, stamina: 80 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '202',
    name: 'Battereina',
    type: [PalmonType.ELECTRIC],
    description: 'An elegant dancer that stores kinetic energy. Each pirouette releases shockwaves that stun nearby foes.',
    imageUrl: 'https://picsum.photos/seed/battereina/200/200',
    baseStats: { hp: 60, attack: 90, defense: 50, speed: 130, stamina: 95 },
    rarity: 'UR',
    role: 'Supporter',
    skills: GENERIC_SKILLS
  },
  {
    id: '203',
    name: 'Limudroid',
    type: [PalmonType.ELECTRIC],
    description: 'A mechanical lemur with extendable limbs. It swings through the battlefield, hacking enemy systems with electric pulses.',
    imageUrl: 'https://picsum.photos/seed/limudroid/200/200',
    baseStats: { hp: 70, attack: 80, defense: 90, speed: 100, stamina: 110 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '204',
    name: 'Fulgairy',
    type: [PalmonType.ELECTRIC],
    description: 'A small sprite born from a lightning strike. It flits around unpredictably, overloading enemy senses.',
    imageUrl: 'https://picsum.photos/seed/fulgairy/200/200',
    baseStats: { hp: 50, attack: 115, defense: 40, speed: 140, stamina: 70 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '205',
    name: 'Abuzzinian',
    type: [PalmonType.ELECTRIC],
    description: 'A regal feline with static-charged fur. It moves silently before unleashing a high-voltage pounce.',
    imageUrl: 'https://picsum.photos/seed/abuzzinian/200/200',
    baseStats: { hp: 65, attack: 105, defense: 55, speed: 125, stamina: 85 },
    rarity: 'UR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '206',
    name: 'Mantleray',
    type: [PalmonType.ELECTRIC],
    description: 'A sky-gliding ray that absorbs storm clouds. It blankets the battlefield in an electric field.',
    imageUrl: 'https://picsum.photos/seed/mantleray/200/200',
    baseStats: { hp: 100, attack: 75, defense: 85, speed: 80, stamina: 120 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  // New Electric SSR/SR
  {
    id: '210',
    name: 'Voltbolt',
    type: [PalmonType.ELECTRIC],
    description: 'A living bolt of energy that moves so fast it appears as a streak of light, crashing into foes with shocking force.',
    imageUrl: 'https://picsum.photos/seed/voltbolt/200/200',
    baseStats: { hp: 70, attack: 95, defense: 50, speed: 105, stamina: 80 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '211',
    name: 'Rotorlotor',
    type: [PalmonType.ELECTRIC],
    description: 'A hovering, drone-like creature with rotating blades that generate electricity, cutting and stunning simultaneously.',
    imageUrl: 'https://picsum.photos/seed/rotorlotor/200/200',
    baseStats: { hp: 80, attack: 85, defense: 70, speed: 90, stamina: 90 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '212',
    name: 'Thunderclawed',
    type: [PalmonType.ELECTRIC],
    description: 'A heavy beast with claws charged to thousands of volts. A single swipe can paralyze a giant.',
    imageUrl: 'https://picsum.photos/seed/thunderclawed/200/200',
    baseStats: { hp: 85, attack: 100, defense: 65, speed: 70, stamina: 85 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '213',
    name: 'Kilohopp',
    type: [PalmonType.ELECTRIC],
    description: 'A speedy rabbit that generates power by hopping. It delivers rapid-fire electric kicks.',
    imageUrl: 'https://picsum.photos/seed/kilohopp/200/200',
    baseStats: { hp: 60, attack: 80, defense: 45, speed: 100, stamina: 70 },
    rarity: 'SR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },

  // --- EARTH ---
  {
    id: '301',
    name: 'Mammolith',
    type: [PalmonType.EARTH],
    description: 'A colossal prehistoric beast covered in stone plating. Its tusks can shatter fortress walls.',
    imageUrl: 'https://picsum.photos/seed/mammolith/200/200',
    baseStats: { hp: 120, attack: 95, defense: 110, speed: 40, stamina: 85 },
    rarity: 'UR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '302',
    name: 'Salamantis',
    type: [PalmonType.EARTH],
    description: 'A deadly hybrid of reptile and insect, blending perfectly with the forest floor to ambush prey.',
    imageUrl: 'https://picsum.photos/seed/salamantis/200/200',
    baseStats: { hp: 70, attack: 115, defense: 60, speed: 105, stamina: 90 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '303',
    name: 'Woozard',
    type: [PalmonType.EARTH],
    description: 'An ancient wooden golem animated by forest magic. It casts powerful root spells to immobilize enemies.',
    imageUrl: 'https://picsum.photos/seed/woozard/200/200',
    baseStats: { hp: 90, attack: 100, defense: 80, speed: 50, stamina: 110 },
    rarity: 'UR',
    role: 'Supporter',
    skills: GENERIC_SKILLS
  },
  {
    id: '304',
    name: 'Surveilynx',
    type: [PalmonType.EARTH],
    description: 'A vigilant wildcat with stones for eyes. It sees everything and detects hidden enemies from miles away.',
    imageUrl: 'https://picsum.photos/seed/surveilynx/200/200',
    baseStats: { hp: 65, attack: 110, defense: 55, speed: 115, stamina: 95 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '305',
    name: 'Baboom',
    type: [PalmonType.EARTH],
    description: 'A heavy-set primate that throws explosive nuts. It creates tremors by slamming the ground.',
    imageUrl: 'https://picsum.photos/seed/baboom/200/200',
    baseStats: { hp: 85, attack: 105, defense: 75, speed: 80, stamina: 100 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '306',
    name: 'Statchew',
    type: [PalmonType.EARTH],
    description: 'A living statue that absorbs damage and reflects it back. It stands unmoving until the perfect moment to strike.',
    imageUrl: 'https://picsum.photos/seed/statchew/200/200',
    baseStats: { hp: 110, attack: 60, defense: 120, speed: 30, stamina: 90 },
    rarity: 'UR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '307',
    name: 'Ghillant',
    type: [PalmonType.EARTH],
    description: 'A giant warrior ant clad in natural armor. It leads armies of insects with military precision.',
    imageUrl: 'https://picsum.photos/seed/ghillant/200/200',
    baseStats: { hp: 80, attack: 110, defense: 85, speed: 75, stamina: 105 },
    rarity: 'UR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  // New Earth SSR/SR
  {
    id: '310',
    name: 'Axollium',
    type: [PalmonType.EARTH],
    description: 'An axolotl-like creature made of rare minerals. It regenerates health rapidly while burrowing underground.',
    imageUrl: 'https://picsum.photos/seed/axollium/200/200',
    baseStats: { hp: 90, attack: 70, defense: 80, speed: 50, stamina: 100 },
    rarity: 'SSR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '311',
    name: 'Cerverdant',
    type: [PalmonType.EARTH],
    description: 'A deer with antlers made of living branches. It heals the land and its allies with nature magic.',
    imageUrl: 'https://picsum.photos/seed/cerverdant/200/200',
    baseStats: { hp: 75, attack: 60, defense: 65, speed: 90, stamina: 90 },
    rarity: 'SSR',
    role: 'Supporter',
    skills: GENERIC_SKILLS
  },
  {
    id: '312',
    name: 'Lendanear',
    type: [PalmonType.EARTH],
    description: 'A rabbit with massive ears that detects tremors. It kicks up dust clouds to blind enemies.',
    imageUrl: 'https://picsum.photos/seed/lendanear/200/200',
    baseStats: { hp: 60, attack: 85, defense: 50, speed: 110, stamina: 75 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '313',
    name: 'Bruiseberry',
    type: [PalmonType.EARTH],
    description: 'A pugnacious plant creature that throws toxic berries. It thrives in rough terrain.',
    imageUrl: 'https://picsum.photos/seed/bruiseberry/200/200',
    baseStats: { hp: 80, attack: 90, defense: 60, speed: 70, stamina: 85 },
    rarity: 'SSR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '314',
    name: 'Terrastudo',
    type: [PalmonType.EARTH],
    description: 'A tortoise with a fortress on its back. It provides mobile cover for smaller Palmon.',
    imageUrl: 'https://picsum.photos/seed/terrastudo/200/200',
    baseStats: { hp: 100, attack: 55, defense: 105, speed: 20, stamina: 110 },
    rarity: 'SSR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '315',
    name: 'Spinchilla',
    type: [PalmonType.EARTH],
    description: 'A chinchilla with sharp spines hidden in its fur. It curls into a ball to roll at enemies.',
    imageUrl: 'https://picsum.photos/seed/spinchilla/200/200',
    baseStats: { hp: 55, attack: 75, defense: 55, speed: 95, stamina: 65 },
    rarity: 'SR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '316',
    name: 'Flouffant',
    type: [PalmonType.EARTH],
    description: 'A small elephant with fluffy, moss-like fur. It charges with surprising force for its size.',
    imageUrl: 'https://picsum.photos/seed/flouffant/200/200',
    baseStats: { hp: 70, attack: 70, defense: 60, speed: 60, stamina: 80 },
    rarity: 'SR',
    role: 'Defender',
    skills: GENERIC_SKILLS
  },
  {
    id: '317',
    name: 'Herculeaf',
    type: [PalmonType.EARTH],
    description: 'A beetle with a horn shaped like a leaf. It can lift objects ten times its weight.',
    imageUrl: 'https://picsum.photos/seed/herculeaf/200/200',
    baseStats: { hp: 65, attack: 85, defense: 70, speed: 55, stamina: 90 },
    rarity: 'SR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
  {
    id: '318',
    name: 'Graffitty',
    type: [PalmonType.EARTH],
    description: 'A mischievous cat that marks territory with muddy paw prints. It confuses enemies with chaotic movement.',
    imageUrl: 'https://picsum.photos/seed/graffitty/200/200',
    baseStats: { hp: 50, attack: 80, defense: 40, speed: 100, stamina: 70 },
    rarity: 'SR',
    role: 'Attacker',
    skills: GENERIC_SKILLS
  },
];

export const TRAITS_DATABASE: Trait[] = [
    // Offensive
    { name: 'Warlike', tier: 'S', category: 'Offensive', description: 'Attack +10%' },
    { name: 'Belligerent', tier: 'S', category: 'Offensive', description: 'Attack +7%' },
    { name: 'Combative', tier: 'A', category: 'Offensive', description: 'Attack +4%' },
    { name: 'Hostile', tier: 'B', category: 'Offensive', description: 'Attack +2%' },
    
    { name: 'Heartless', tier: 'S', category: 'Offensive', description: 'Crit Damage +15%' },
    { name: 'Ruthless', tier: 'S', category: 'Offensive', description: 'Crit Damage +8%' },
    { name: 'Brutal', tier: 'A', category: 'Offensive', description: 'Crit Damage +4%' },
    { name: 'Mean', tier: 'B', category: 'Offensive', description: 'Crit Damage +3%' },

    { name: 'Blessed', tier: 'S', category: 'Offensive', description: 'Crit Rate +8%' },
    { name: 'Fortunate', tier: 'S', category: 'Offensive', description: 'Crit Rate +5%' },
    { name: 'Favored', tier: 'A', category: 'Offensive', description: 'Crit Rate +2.5%' },
    { name: 'Lucky', tier: 'B', category: 'Offensive', description: 'Crit Rate +1.5%' },

    { name: 'Deadeye', tier: 'S', category: 'Offensive', description: 'Accuracy +8%' },
    { name: 'Sharpshooter', tier: 'S', category: 'Offensive', description: 'Accuracy +5%' },
    { name: 'Crack Shot', tier: 'A', category: 'Offensive', description: 'Accuracy +2.5%' },
    { name: 'Gunner', tier: 'B', category: 'Offensive', description: 'Accuracy +1.5%' },

    // Defensive
    { name: 'Vigorous', tier: 'S', category: 'Defensive', description: 'HP +10%' },
    { name: 'Robust', tier: 'S', category: 'Defensive', description: 'HP +7%' },
    { name: 'Energetic', tier: 'A', category: 'Defensive', description: 'HP +4%' },
    { name: 'Durable', tier: 'B', category: 'Defensive', description: 'HP +2%' },

    { name: 'Unshakeable', tier: 'S', category: 'Defensive', description: 'Defense +10%' },
    { name: 'Steadfast', tier: 'S', category: 'Defensive', description: 'Defense +7%' },
    { name: 'Resolute', tier: 'A', category: 'Defensive', description: 'Defense +4%' },
    { name: 'Rooted', tier: 'B', category: 'Defensive', description: 'Defense +2%' },

    { name: 'Diamond Skull', tier: 'S', category: 'Defensive', description: 'Crit Defense +15%' },
    { name: 'Steel Skull', tier: 'S', category: 'Defensive', description: 'Crit Defense +8%' },
    { name: 'Iron Skull', tier: 'A', category: 'Defensive', description: 'Crit Defense +4%' },
    { name: 'Stone Skull', tier: 'B', category: 'Defensive', description: 'Crit Defense +3%' },

    { name: 'Iron Will', tier: 'S', category: 'Defensive', description: 'Tenacity +8%' },
    { name: 'Unyielding', tier: 'S', category: 'Defensive', description: 'Tenacity +5%' },
    { name: 'Hardy', tier: 'A', category: 'Defensive', description: 'Tenacity +2.5%' },
    { name: 'Stubborn', tier: 'B', category: 'Defensive', description: 'Tenacity +1.5%' },

    { name: 'Shadow', tier: 'S', category: 'Defensive', description: 'Evasion +8%' },
    { name: 'Elusive', tier: 'S', category: 'Defensive', description: 'Evasion +5%' },
    { name: 'Slippery', tier: 'A', category: 'Defensive', description: 'Evasion +2.5%' },
    { name: 'Nimble', tier: 'B', category: 'Defensive', description: 'Evasion +1.5%' },

    { name: 'Serene', tier: 'S', category: 'Defensive', description: 'Stun Resist +12%' },
    { name: 'Clear-Headed', tier: 'S', category: 'Defensive', description: 'Stun Resist +7%' },
    { name: 'Steady', tier: 'A', category: 'Defensive', description: 'Stun Resist +5%' },
    { name: 'Calm', tier: 'B', category: 'Defensive', description: 'Stun Resist +2%' },

    // Production Traits
    { name: 'Supersonic', tier: 'S', category: 'Production', description: 'Move Speed +10%' },
    { name: 'Fleet-Footed', tier: 'A', category: 'Production', description: 'Move Speed +5%' },
    { name: 'Speedy', tier: 'B', category: 'Production', description: 'Move Speed +3%' },

    { name: 'Light. Affinity (A)', tier: 'S', category: 'Production', description: 'Charging Output +10%' },
    { name: 'Battery Pack (B)', tier: 'A', category: 'Production', description: 'Charging Output +5%' },
    { name: 'E-Conductor (B)', tier: 'B', category: 'Production', description: 'Charging Output +3%' },

    { name: 'Forge Fanatic', tier: 'S', category: 'Production', description: 'Smelting Output +30%' },
    { name: 'Bellow Fellow', tier: 'A', category: 'Production', description: 'Smelting Output +10%' },
    { name: 'Anvil Adept', tier: 'B', category: 'Production', description: 'Smelting Output +5%' },

    { name: 'Wood Whiz', tier: 'S', category: 'Production', description: 'Sawing Output +30%' },
    { name: 'Saw Savant', tier: 'A', category: 'Production', description: 'Sawing Output +10%' },
    { name: 'Workshopper', tier: 'B', category: 'Production', description: 'Sawing Output +5%' },

    { name: 'Alchemist', tier: 'S', category: 'Production', description: 'Magicking Output +8%' },
    // A-Tier Alchemist repeats name but different tier
    { name: 'Alchemist', tier: 'A', category: 'Production', description: 'Magicking Output +5%' },
    { name: 'Alchemist', tier: 'B', category: 'Production', description: 'Magicking Output +2%' },

    { name: 'Dreamium Hunter', tier: 'S', category: 'Production', description: 'Dreamium Output +8%' },
    { name: 'Dreamium Hunter', tier: 'A', category: 'Production', description: 'Dreamium Output +5%' },
    { name: 'Dreamium Hunter', tier: 'B', category: 'Production', description: 'Dreamium Output +2%' },

    { name: 'Caffinated', tier: 'S', category: 'Production', description: 'Energy Depletion -50%' },
    { name: 'Caffinated', tier: 'A', category: 'Production', description: 'Energy Depletion -25%' },
    { name: 'Caffinated', tier: 'B', category: 'Production', description: 'Energy Depletion -10%' },

    { name: 'Light Eater', tier: 'S', category: 'Production', description: 'Hunger Depletion -50%' },
    { name: 'Light Eater', tier: 'A', category: 'Production', description: 'Hunger Depletion -25%' },
    { name: 'Light Eater', tier: 'B', category: 'Production', description: 'Hunger Depletion -10%' },
    
    { name: 'Temperate', tier: 'S', category: 'Production', description: 'Food Consumption -50%' },
    { name: 'Temperate', tier: 'A', category: 'Production', description: 'Food Consumption -25%' },
    { name: 'Temperate', tier: 'B', category: 'Production', description: 'Food Consumption -10%' },

    { name: 'Sweet Dreams', tier: 'S', category: 'Production', description: 'Bed EXP +15%' },
    { name: 'Sweet Dreams', tier: 'A', category: 'Production', description: 'Bed EXP +10%' },
    { name: 'Sweet Dreams', tier: 'B', category: 'Production', description: 'Bed EXP +5%' },

    { name: 'Comfy', tier: 'S', category: 'Production', description: 'Bed EXP per second +3 exp' },
    { name: 'Comfy', tier: 'A', category: 'Production', description: 'Bed EXP per second +2 exp' },
    { name: 'Comfy', tier: 'B', category: 'Production', description: 'Bed EXP per second +1 exp' },

    // Timer Reduction
    { name: 'Engineer', tier: 'S', category: 'Timer', description: 'Construction -900s' },
    { name: 'Engineer', tier: 'A', category: 'Timer', description: 'Construction -300s' },
    { name: 'Engineer', tier: 'B', category: 'Timer', description: 'Construction -120s' },

    { name: 'Prodigy', tier: 'S', category: 'Timer', description: 'Research -900s' },
    { name: 'Prodigy', tier: 'A', category: 'Timer', description: 'Research -300s' },
    { name: 'Prodigy', tier: 'B', category: 'Timer', description: 'Research -120s' },

    { name: 'Coach', tier: 'S', category: 'Timer', description: 'Training -8%' },
    { name: 'Coach', tier: 'A', category: 'Timer', description: 'Training -4%' },
    { name: 'Coach', tier: 'B', category: 'Timer', description: 'Training -2%' },

    { name: 'Healing Touch', tier: 'S', category: 'Timer', description: 'Healing -8%' },
    { name: 'Healing Touch', tier: 'A', category: 'Timer', description: 'Healing -4%' },
    { name: 'Healing Touch', tier: 'B', category: 'Timer', description: 'Healing -2%' },

    // Other
    { name: 'Generous', tier: 'A', category: 'Other', description: 'Reward Dismiss 50%' },
];

export const TYPE_COLORS: Record<string, string> = {
  Fire: 'bg-red-500/20 text-red-500 border border-red-500/30',
  Water: 'bg-blue-500/20 text-blue-500 border border-blue-500/30',
  Earth: 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30',
  Electric: 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30',
};

export const RARITY_COLORS: Record<string, string> = {
  UR: 'text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]',
  SSR: 'text-purple-500 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]',
  SR: 'text-blue-400 drop-shadow-[0_0_6px_rgba(96,165,250,0.8)]',
  R: 'text-slate-400',
};

export const TRAIT_TIER_COLORS: Record<string, string> = {
    SS: 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg border border-purple-400',
    S: 'bg-orange-500 text-white border-2 border-orange-700 shadow-md',
    A: 'bg-purple-500 text-white border-2 border-purple-700 shadow-sm',
    B: 'bg-blue-500 text-white border-2 border-blue-700 shadow-sm',
};