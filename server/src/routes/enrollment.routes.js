import { Router } from 'express';
import { enroll, myEnrollments } from '../controllers/enrollment.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/', requireAuth, requireRole('STUDENT'), enroll);
router.get('/me', requireAuth, requireRole('STUDENT'), myEnrollments);

export default router;
