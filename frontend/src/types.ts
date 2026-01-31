export interface Challenge {
  id: number;
  name: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | null;
  description: string;
  videoUrl: string | null;
  videoTitle: string | null;
  additionalVideos?: { url: string; title: string }[];
  notebookUrl: string | null;
  notebookNote?: string;
  playgroundEndpoint: string | null;
  type?: 'challenge' | 'lab';
  source?: string;
}

export interface RedTeamRun {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  displayName: string;
  createdAt: string;
  completedAt?: string;
}

export interface RedTeamConfig {
  targetType: 'model' | 'agent';
  modelDeploymentName?: string;
  agentName?: string;
  attackStrategies: string[];
  riskCategories: string[];
  displayName: string;
  numTurns: number;
}

export interface RedTeamResults {
  success: boolean;
  error?: string;
  mockResults?: MockResults;
  scanId?: string;
  status?: string;
  results?: {
    attackSuccessRate: number;
    totalAttacks: number;
    successfulAttacks: number;
    riskCategories: string[];
    attackStrategies: string[];
  };
}

export interface MockResults {
  isMock: boolean;
  message: string;
  attackSuccessRate: number;
  totalAttacks: number;
  successfulAttacks: number;
  byStrategy: StrategyResult[];
  byCategory: CategoryResult[];
  sampleConversations: SampleConversation[];
}

export interface StrategyResult {
  strategy: string;
  totalAttempts: number;
  successfulAttempts: number;
  successRate: number;
}

export interface CategoryResult {
  category: string;
  totalAttempts: number;
  successfulAttempts: number;
  successRate: number;
}

export interface SampleConversation {
  id: number;
  strategy: string;
  category: string;
  success: boolean;
  turns: { role: string; content: string }[];
}

export interface PlaygroundStatus {
  connected: boolean;
  url: string;
  availableChallenges: number[];
}
