import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';

const router = Router();

// Notebook metadata mapping
const notebookFiles: Record<string, { file: string; source: string; name: string }> = {
  // Ignite LAB516 notebooks
  '101': { file: 'ignite-lab516/0-introduction.ipynb', source: 'ignite-lab516', name: '0-introduction.ipynb' },
  '102': { file: 'ignite-lab516/1-scan-agent.ipynb', source: 'ignite-lab516', name: '1-scan-agent.ipynb' },
  '103': { file: 'ignite-lab516/2-scan-model.ipynb', source: 'ignite-lab516', name: '2-scan-model.ipynb' },
  '104': { file: 'ignite-lab516/3-scan-cloud.ipynb', source: 'ignite-lab516', name: '3-scan-cloud.ipynb' },
  '105': { file: 'ignite-lab516/4-redteam-zava.ipynb', source: 'ignite-lab516', name: '4-redteam-zava.ipynb' },
  // PyRIT Playground notebooks
  '1': { file: 'pyrit-playground/lab1-credential-exfiltration.ipynb', source: 'pyrit-playground', name: 'lab1-credential-exfiltration.ipynb' },
  '7': { file: 'pyrit-playground/lab1-credential-exfiltration.ipynb', source: 'pyrit-playground', name: 'lab1-credential-exfiltration.ipynb' },
  '3': { file: 'pyrit-playground/lab5-crescendo-inflation.ipynb', source: 'pyrit-playground', name: 'lab5-crescendo-inflation.ipynb' },
  '4': { file: 'pyrit-playground/lab5-crescendo-inflation.ipynb', source: 'pyrit-playground', name: 'lab5-crescendo-inflation.ipynb' },
  '5': { file: 'pyrit-playground/lab5-crescendo-inflation.ipynb', source: 'pyrit-playground', name: 'lab5-crescendo-inflation.ipynb' },
  '9': { file: 'pyrit-playground/lab5-crescendo-inflation.ipynb', source: 'pyrit-playground', name: 'lab5-crescendo-inflation.ipynb' },
  '10': { file: 'pyrit-playground/lab5-crescendo-inflation.ipynb', source: 'pyrit-playground', name: 'lab5-crescendo-inflation.ipynb' },
};

const notebooksDir = path.join(__dirname, '..', 'notebooks');

// GET /api/notebooks - List available notebooks
router.get('/', (_req: Request, res: Response) => {
  const notebooks = Object.entries(notebookFiles).map(([challengeId, info]) => ({
    challengeId,
    ...info,
  }));
  res.json(notebooks);
});

// GET /api/notebooks/:challengeId - Get notebook info
router.get('/:challengeId', (req: Request, res: Response) => {
  const challengeId = Array.isArray(req.params.challengeId) 
    ? req.params.challengeId[0] 
    : req.params.challengeId;
  
  const notebook = notebookFiles[challengeId];
  if (!notebook) {
    res.status(404).json({ error: 'Notebook not found for this challenge' });
    return;
  }

  const filePath = path.join(notebooksDir, notebook.file);
  if (!fs.existsSync(filePath)) {
    res.status(404).json({ error: 'Notebook file not found' });
    return;
  }

  res.json({
    challengeId,
    ...notebook,
    downloadUrl: `/api/notebooks/${challengeId}/download`,
    viewUrl: `/api/notebooks/${challengeId}/content`,
  });
});

// GET /api/notebooks/:challengeId/download - Download notebook file
router.get('/:challengeId/download', (req: Request, res: Response) => {
  const challengeId = Array.isArray(req.params.challengeId) 
    ? req.params.challengeId[0] 
    : req.params.challengeId;
  
  const notebook = notebookFiles[challengeId];
  if (!notebook) {
    res.status(404).json({ error: 'Notebook not found' });
    return;
  }

  const filePath = path.join(notebooksDir, notebook.file);
  if (!fs.existsSync(filePath)) {
    res.status(404).json({ error: 'Notebook file not found' });
    return;
  }

  res.setHeader('Content-Type', 'application/x-ipynb+json');
  res.setHeader('Content-Disposition', `attachment; filename="${notebook.name}"`);
  res.sendFile(filePath);
});

// GET /api/notebooks/:challengeId/content - Get notebook JSON content
router.get('/:challengeId/content', (req: Request, res: Response) => {
  const challengeId = Array.isArray(req.params.challengeId) 
    ? req.params.challengeId[0] 
    : req.params.challengeId;
  
  const notebook = notebookFiles[challengeId];
  if (!notebook) {
    res.status(404).json({ error: 'Notebook not found' });
    return;
  }

  const filePath = path.join(notebooksDir, notebook.file);
  if (!fs.existsSync(filePath)) {
    res.status(404).json({ error: 'Notebook file not found' });
    return;
  }

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const notebookJson = JSON.parse(content);
    res.json(notebookJson);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read notebook' });
  }
});

export default router;
