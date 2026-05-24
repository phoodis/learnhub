import { z } from 'zod';
import { prisma } from '../services/prisma.js';

const EnrollSchema = z.object({ courseId: z.string().min(1) });

// POST /api/enrollments  (Student)
export async function enroll(req, res) {
  const { courseId } = EnrollSchema.parse(req.body);

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) return res.status(404).json({ error: 'Course not found' });

  // upsert pattern via unique [studentId, courseId]
  const enrollment = await prisma.enrollment.upsert({
    where: { studentId_courseId: { studentId: req.user.id, courseId } },
    update: {},
    create: { studentId: req.user.id, courseId, status: 'ACTIVE' },
  });

  await prisma.course.update({
    where: { id: courseId },
    data: { enrollmentCount: { increment: 1 } },
  });

  res.status(201).json({ enrollment });
}

// GET /api/enrollments/me  (Student)
export async function myEnrollments(req, res) {
  const items = await prisma.enrollment.findMany({
    where: { studentId: req.user.id },
    orderBy: { enrolledAt: 'desc' },
    include: {
      course: {
        include: {
          category: true,
          instructor: { select: { id: true, name: true, avatarUrl: true } },
        },
      },
    },
  });
  res.json({ items });
}
