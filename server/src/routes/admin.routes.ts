import { Router } from 'express';
import { registerAdminHandler } from '../controllers/admin.controller';

const router = Router();

/**
 * POST /api/admin/register
 * Register a new admin user
 * Requires: name, email, password, adminSecretKey
 */
router.post('/register', registerAdminHandler);

export default router;
