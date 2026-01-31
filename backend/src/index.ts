import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import challengesRouter from './routes/challenges';
import agentRedTeamRouter from './routes/agent-redteam';
import notebooksRouter from './routes/notebooks';
import { checkPlaygroundConnection, getPlaygroundChallengeUrl } from './services/playground-labs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/challenges', challengesRouter);
app.use('/api/agent-redteam', agentRedTeamRouter);
app.use('/api/notebooks', notebooksRouter);

// Playground Labs status endpoint
app.get('/api/playground/status', async (_req, res) => {
  const status = await checkPlaygroundConnection();
  res.json(status);
});

// Playground Labs challenge URL endpoint
app.get('/api/playground/challenge/:id/url', (req, res) => {
  const challengeId = parseInt(req.params.id, 10);
  if (isNaN(challengeId) || challengeId < 1 || challengeId > 12) {
    res.status(400).json({ error: 'Invalid challenge ID' });
    return;
  }
  res.json({ url: getPlaygroundChallengeUrl(challengeId) });
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📚 Challenges API: http://localhost:${PORT}/api/challenges`);
  console.log(`📓 Notebooks API: http://localhost:${PORT}/api/notebooks`);
  console.log(`🔴 Red Team API: http://localhost:${PORT}/api/agent-redteam`);
});
