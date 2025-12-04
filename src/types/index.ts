export type UserRole = 'SURVIVOR' | 'NIKITA' | 'ADMIN';

export type RoundStatusFilter = 'active' | 'cooldown' | 'finished';

export interface User {
  username: string;
  role: UserRole;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  username: string;
  role: UserRole;
  token: string;
}

export interface Round {
  id: string;
  startTime: string;
  endTime: string;
  totalScore: number;
  createdAt: string;
}

export interface RoundsListResponse {
  data: Round[];
  pagination: {
    limit: number;
    nextCursor: string | null;
    hasMore: boolean;
  };
}

export interface TopStat {
  taps: number;
  score: number;
  user: {
    username: string;
  };
}

export interface MyStats {
  taps: number;
  score: number;
}

export interface RoundDetails {
  round: Round;
  topStats: TopStat[];
  myStats: MyStats;
}

export interface TapResponse {
  taps: number;
  score: number;
}

export interface ApiError {
  message: string;
}

