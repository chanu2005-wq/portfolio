import { Router } from 'express';
import { contactController } from '../controllers/contactController.js';
import { validateContact } from '../utils/validation.js';

const router = Router();

/**
 * POST /api/contact
 * Submit a contact form message.
 */
router.post('/', validateContact, contactController.submitContact);

export default router;
