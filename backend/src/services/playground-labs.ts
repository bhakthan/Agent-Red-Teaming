import axios from 'axios';

const PLAYGROUND_LABS_URL = process.env.PLAYGROUND_LABS_URL || 'http://localhost:5000';
const PLAYGROUND_AUTH_KEY = process.env.PLAYGROUND_AUTH_KEY || '';

export interface PlaygroundLabsStatus {
  connected: boolean;
  url: string;
  availableChallenges: number[];
}

export async function checkPlaygroundConnection(): Promise<PlaygroundLabsStatus> {
  try {
    const response = await axios.get(`${PLAYGROUND_LABS_URL}/health`, {
      timeout: 3000
    });
    
    return {
      connected: response.status === 200,
      url: PLAYGROUND_LABS_URL,
      availableChallenges: Array.from({ length: 12 }, (_, i) => i + 1)
    };
  } catch (error) {
    return {
      connected: false,
      url: PLAYGROUND_LABS_URL,
      availableChallenges: []
    };
  }
}

export function getPlaygroundChallengeUrl(challengeId: number): string {
  if (!PLAYGROUND_AUTH_KEY) {
    return `${PLAYGROUND_LABS_URL}/challenge/${challengeId}`;
  }
  return `${PLAYGROUND_LABS_URL}/login?auth=${PLAYGROUND_AUTH_KEY}&redirect=/challenge/${challengeId}`;
}

export async function proxyToPlayground(path: string, method: string = 'GET', data?: any): Promise<any> {
  const url = `${PLAYGROUND_LABS_URL}${path}`;
  const headers: Record<string, string> = {};
  
  if (PLAYGROUND_AUTH_KEY) {
    headers['Authorization'] = `Bearer ${PLAYGROUND_AUTH_KEY}`;
  }

  try {
    const response = await axios({
      method,
      url,
      data,
      headers,
      timeout: 30000
    });
    return response.data;
  } catch (error: any) {
    throw new Error(`Playground Labs request failed: ${error.message}`);
  }
}
