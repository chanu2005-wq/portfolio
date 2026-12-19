import { Router } from 'express';
import { projectController } from '../controllers/projectController.js';

const router = Router();

/**
 * GET /api/projects
 * Retrieve all projects.
 */
router.get('/', projectController.getProjects);

export default router;
