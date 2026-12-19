import { Router } from 'express';

const router = Router();

/**
 * GET /api/health
 * Health check endpoint to verify the backend is running.
 */
router.get('/', (_req, res) => {
  return res.status(200).json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'portfolio-backend',
  });
});

export default router;
