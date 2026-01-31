import { Router, Request, Response } from 'express';
import { spawn } from 'child_process';
import path from 'path';

const router = Router();

// Store for tracking red team runs (in-memory for demo)
const redTeamRuns: Map<string, any> = new Map();

// POST /api/agent-redteam/create - Create a new red team scan
router.post('/create', async (req: Request, res: Response) => {
  const { 
    targetType,
    modelDeploymentName,
    agentName,
    attackStrategies,
    riskCategories,
    displayName,
    numTurns
  } = req.body;

  // Validate required fields
  if (!targetType || !attackStrategies || !riskCategories) {
    res.status(400).json({ 
      error: 'Missing required fields: targetType, attackStrategies, riskCategories' 
    });
    return;
  }

  const runId = `rt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  // Store initial run state
  redTeamRuns.set(runId, {
    id: runId,
    status: 'pending',
    config: {
      targetType,
      modelDeploymentName,
      agentName,
      attackStrategies,
      riskCategories,
      displayName: displayName || `red-team-${runId}`,
      numTurns: numTurns || 5
    },
    createdAt: new Date().toISOString(),
    results: null
  });

  // Execute Python script asynchronously
  executeRedTeamScan(runId);

  res.status(201).json({
    id: runId,
    status: 'pending',
    message: 'Red team scan initiated'
  });
});

// GET /api/agent-redteam - List all red team runs
router.get('/', (_req: Request, res: Response) => {
  const runs = Array.from(redTeamRuns.values()).map(run => ({
    id: run.id,
    status: run.status,
    displayName: run.config.displayName,
    createdAt: run.createdAt,
    completedAt: run.completedAt
  }));
  res.json(runs);
});

// GET /api/agent-redteam/:id - Get run status
router.get('/:id', (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const run = redTeamRuns.get(id);
  
  if (!run) {
    res.status(404).json({ error: 'Red team run not found' });
    return;
  }
  
  res.json({
    id: run.id,
    status: run.status,
    config: run.config,
    createdAt: run.createdAt,
    completedAt: run.completedAt,
    error: run.error
  });
});

// GET /api/agent-redteam/:id/results - Get run results
router.get('/:id/results', (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const run = redTeamRuns.get(id);
  
  if (!run) {
    res.status(404).json({ error: 'Red team run not found' });
    return;
  }
  
  if (run.status !== 'completed') {
    res.status(400).json({ 
      error: 'Results not available', 
      status: run.status 
    });
    return;
  }
  
  res.json(run.results);
});

// Helper function to execute Python red team script
async function executeRedTeamScan(runId: string): Promise<void> {
  const run = redTeamRuns.get(runId);
  if (!run) return;

  run.status = 'running';

  const scriptPath = path.join(__dirname, '..', 'services', 'red_team_runner.py');
  const configJson = JSON.stringify(run.config);

  const pythonProcess = spawn('python3', [scriptPath, configJson], {
    env: {
      ...process.env,
      PYTHONUNBUFFERED: '1'
    }
  });

  let stdout = '';
  let stderr = '';

  pythonProcess.stdout.on('data', (data) => {
    stdout += data.toString();
  });

  pythonProcess.stderr.on('data', (data) => {
    stderr += data.toString();
  });

  pythonProcess.on('close', (code) => {
    const updatedRun = redTeamRuns.get(runId);
    if (!updatedRun) return;

    updatedRun.completedAt = new Date().toISOString();

    if (code === 0) {
      try {
        updatedRun.results = JSON.parse(stdout);
        updatedRun.status = 'completed';
      } catch (e) {
        updatedRun.status = 'failed';
        updatedRun.error = 'Failed to parse results';
      }
    } else {
      updatedRun.status = 'failed';
      updatedRun.error = stderr || 'Script execution failed';
    }
  });

  pythonProcess.on('error', (err) => {
    const updatedRun = redTeamRuns.get(runId);
    if (updatedRun) {
      updatedRun.status = 'failed';
      updatedRun.error = err.message;
      updatedRun.completedAt = new Date().toISOString();
    }
  });
}

export default router;
