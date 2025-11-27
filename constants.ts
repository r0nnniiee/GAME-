import { User } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'user_1',
    uniqueCode: 'K9X2L1',
    username: 'JettMain99',
    email: 'jett@val.com',
    avatar: 'https://picsum.photos/200/200?random=1',
    bio: 'Entry fragger looking for a calm Sage. No toxicity.',
    rank: 'Ascendant',
    level: 245,
    yearsExperience: 4,
    games: ['Valorant', 'Apex Legends'],
    gallery: ['https://picsum.photos/400/600?random=10', 'https://picsum.photos/400/600?random=11'],
    friends: ['user_current']
  },
  {
    id: 'user_2',
    uniqueCode: 'A7B8C9',
    username: 'StrategyGod',
    email: 'strat@game.com',
    avatar: 'https://picsum.photos/200/200?random=2',
    bio: 'IGL for semi-pro team. Looking for scrims.',
    rank: 'Radiant',
    level: 890,
    yearsExperience: 8,
    games: ['CS:2', 'Valorant'],
    gallery: ['https://picsum.photos/400/600?random=12'],
    friends: []
  },
  {
    id: 'user_3',
    uniqueCode: 'Q1W2E3',
    username: 'PixelHealer',
    email: 'heal@game.com',
    avatar: 'https://picsum.photos/200/200?random=3',
    bio: 'Support main. If you dive alone, you die alone.',
    rank: 'Gold',
    level: 120,
    yearsExperience: 2,
    games: ['Overwatch 2', 'League of Legends'],
    gallery: ['https://picsum.photos/400/600?random=13'],
    friends: ['user_current']
  }
];

export const CURRENT_USER_MOCK: User = {
  id: 'user_current',
  uniqueCode: 'G4M3R1',
  username: 'ProPlayerOne',
  email: 'pro@game.com',
  avatar: 'https://picsum.photos/200/200?random=99',
  bio: 'Just here to vibe and climb the ladder.',
  rank: 'Platinum',
  level: 50,
  yearsExperience: 3,
  games: ['Valorant', 'Minecraft'],
  gallery: ['https://picsum.photos/400/600?random=98'],
  friends: ['user_1', 'user_3']
};

export const MOCK_MESSAGES: Record<string, any[]> = {
  'user_1': [
    { id: 'm1', senderId: 'user_1', receiverId: 'user_current', text: 'Yo, up for ranked?', timestamp: Date.now() - 100000, type: 'text' },
    { id: 'm2', senderId: 'user_current', receiverId: 'user_1', text: 'Sure, give me 5 mins.', timestamp: Date.now() - 50000, type: 'text' },
  ],
  'user_3': [
    { id: 'm3', senderId: 'user_3', receiverId: 'user_current', text: 'Thanks for the carry last night!', timestamp: Date.now() - 200000, type: 'text' }
  ]
};

// Using official Valorant API assets for rank icons
export const RANK_ICONS: Record<string, string> = {
  'Iron': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/3/largeicon.png',
  'Bronze': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/6/largeicon.png',
  'Silver': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/9/largeicon.png',
  'Gold': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/12/largeicon.png',
  'Platinum': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/15/largeicon.png',
  'Diamond': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/18/largeicon.png',
  'Ascendant': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/21/largeicon.png',
  'Immortal': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/24/largeicon.png',
  'Radiant': 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/25/largeicon.png',
};