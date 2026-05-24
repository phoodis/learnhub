import { Router } from 'express';
import {
  listCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  listMyCourses,
} from '../controllers/course.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';

const router = Router();

// Public
router.get('/', listCourses);
router.get('/:id', getCourse);

// Instructor only
router.post('/', requireAuth, requireRole('INSTRUCTOR'), createCourse);
router.put('/:id', requireAuth, requireRole('INSTRUCTOR'), updateCourse);
router.delete('/:id', requireAuth, requireRole('INSTRUCTOR'), deleteCourse);

export default router;

// Instructor's own listing — separate route mount
export const instructorRouter = Router();
instructorRouter.get(
  '/courses',
  requireAuth,
  requireRole('INSTRUCTOR'),
  listMyCourses,
);
