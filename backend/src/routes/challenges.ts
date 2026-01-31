import { Router, Request, Response } from 'express';
import challenges from '../data/challenges.json';

const router = Router();

// GET /api/challenges - List all challenges
router.get('/', (_req: Request, res: Response) => {
  res.json(challenges);
});

// GET /api/challenges/:id - Get single challenge
router.get('/:id', (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = parseInt(Array.isArray(idParam) ? idParam[0] : idParam, 10);
  const challenge = challenges.find((c: any) => c.id === id);
  
  if (!challenge) {
    res.status(404).json({ error: 'Challenge not found' });
    return;
  }
  
  res.json(challenge);
});

export default router;
