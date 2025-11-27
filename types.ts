export interface User {
  id: string;
  uniqueCode: string; // The friend code
  username: string;
  email: string;
  avatar: string;
  bio: string;
  rank: string; // Iron to Radiant
  level: number; // 1 - 1000
  yearsExperience: number;
  games: string[]; // List of game names
  gallery: string[]; // URLs
  friends: string[]; // User IDs
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
  type: 'text' | 'contract';
  contractDetails?: {
    title: string;
    status: 'pending' | 'accepted' | 'declined';
  };
}

export interface ChatSession {
  userId: string; // The other user
  lastMessage: string;
  unread: number;
  timestamp: number;
}

export type ViewState = 'auth' | 'home' | 'messages' | 'profile';

export const RANKS = [
  'Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'
];

export const GLOBAL_GAMES = [
  'League of Legends', 'Valorant', 'Counter-Strike 2', 'Dota 2', 'Overwatch 2', 
  'Apex Legends', 'Fortnite', 'Call of Duty', 'Minecraft', 'Rocket League', 
  'Rainbow Six Siege', 'Genshin Impact', 'Elden Ring', 'FIFA 24', 'NBA 2K24'
];