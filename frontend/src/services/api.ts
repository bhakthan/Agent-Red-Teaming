import axios from 'axios';
import type { Challenge, RedTeamConfig, RedTeamRun, RedTeamResults, PlaygroundStatus } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
});

// Challenges API
export const getChallenges = async (): Promise<Challenge[]> => {
  const response = await api.get('/challenges');
  return response.data;
};

export const getChallenge = async (id: number): Promise<Challenge> => {
  const response = await api.get(`/challenges/${id}`);
  return response.data;
};

// Notebooks API
export interface NotebookInfo {
  challengeId: string;
  file: string;
  source: string;
  name: string;
  downloadUrl: string;
  viewUrl: string;
}

export const getNotebookInfo = async (challengeId: number): Promise<NotebookInfo> => {
  const response = await api.get(`/notebooks/${challengeId}`);
  return response.data;
};

export const getNotebookDownloadUrl = (challengeId: number): string => {
  return `${API_BASE}/notebooks/${challengeId}/download`;
};

// Agent Red Team API
export const createRedTeamRun = async (config: RedTeamConfig): Promise<{ id: string; status: string; message: string }> => {
  const response = await api.post('/agent-redteam/create', config);
  return response.data;
};

export const getRedTeamRuns = async (): Promise<RedTeamRun[]> => {
  const response = await api.get('/agent-redteam');
  return response.data;
};

export const getRedTeamRun = async (id: string): Promise<RedTeamRun & { config: RedTeamConfig; error?: string }> => {
  const response = await api.get(`/agent-redteam/${id}`);
  return response.data;
};

export const getRedTeamResults = async (id: string): Promise<RedTeamResults> => {
  const response = await api.get(`/agent-redteam/${id}/results`);
  return response.data;
};

// Playground Labs API
export const getPlaygroundStatus = async (): Promise<PlaygroundStatus> => {
  const response = await api.get('/playground/status');
  return response.data;
};

export const getPlaygroundChallengeUrl = async (id: number): Promise<{ url: string }> => {
  const response = await api.get(`/playground/challenge/${id}/url`);
  return response.data;
};
