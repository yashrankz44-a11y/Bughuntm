export type UserRole = 'guest' | 'tester' | 'beta_tester';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  points: number;
  approvedBugs: number;
  badges: string[];
  isFirstLogin: boolean;
}

export interface BugReport {
  id: string;
  title: string;
  description: string;
  severity: 'valid' | 'high' | 'critical';
  hasScreenshot: boolean;
  hasVideo: boolean;
  hasClearSteps: boolean;
  status: 'pending' | 'approved' | 'rejected';
  pointsEarned: number;
  date: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  bugs: number;
  isUser?: boolean;
}
