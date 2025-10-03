import { Router, Request, Response } from 'express';

const router: Router = Router();

// Example API endpoint
router.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Doma API Server',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      api: '/api'
    }
  });
});

// Example protected route
router.get('/protected', (req: Request, res: Response) => {
  res.json({
    message: 'This is a protected route',
    timestamp: new Date().toISOString()
  });
});

export default router;
