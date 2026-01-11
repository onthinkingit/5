
export type Language = 'en' | 'bn';

export enum UserLevel {
  SILVER = 'Silver',
  PLUTONIUM = 'Plutonium',
  GOLDEN = 'Golden',
  SUPERMAN = 'Super Man'
}

export type TransactionType = 'deposit' | 'withdraw' | 'match_fee' | 'win' | 'referral_bonus';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  bonusUsed: number;
  date: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface User {
  id: string;
  phone: string;
  username: string;
  cashBalance: number;
  bonusBalance: number;
  referralId: string;
  referredBy?: string;
  totalReferred: number;
  referralEarnings: number;
  matchesPlayed: number;
  wins: number;
  losses: number;
  status: 'active' | 'banned';
  level: UserLevel;
}

export interface Match {
  id: string;
  mode: '2P' | '4P';
  entryFee: number;
  prizePool: number;
  players: string[];
  winnerId?: string;
  startTime: string;
  status: 'waiting' | 'playing' | 'completed';
}

export interface AdminStats {
  totalCommission: number;
  totalBonusesPaid: number;
  netProfit: number;
  activeUsers: number;
  bkashNumber: string;
  nagadNumber: string;
}

export interface AppState {
  currentUser: User | null;
  isAdmin: boolean;
  language: Language;
  users: User[];
  matches: Match[];
  adminStats: AdminStats;
  transactions: Transaction[];
}
