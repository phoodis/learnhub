import { z } from 'zod';
import { prisma } from '../services/prisma.js';

const LevelEnum = z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']);
const FormatEnum = z.enum(['ONLINE', 'OFFLINE', 'HYBRID']);

const CourseCreateSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.number().nonnegative(),
  categoryId: z.string().min(1),
  level: LevelEnum.default('BEGINNER'),
  format: FormatEnum.default('ONLINE'),
  thumbnailUrl: z.string().url().optional(),
  previewVideoUrl: z.string().url().optional(),
  location: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  seats: z.number().int().positive().optional(),
  isPublished: z.boolean().optional(),
});

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

// GET /api/courses
// Query: ?category=slug&minPrice=&maxPrice=&level=&format=&q=&sort=&page=&limit=
export async function listCourses(req, res) {
  const {
    category,
    minPrice,
    maxPrice,
    level,
    format,
    q,
    sort = 'newest',
    page = '1',
    limit = '12',
  } = req.query;

  const where = { isPublished: true };

  if (category) where.category = { slug: String(category) };
  if (level) where.level = String(level);
  if (format) where.format = String(format);
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
  }
  if (q) {
    where.OR = [
      { title: { contains: String(q), mode: 'insensitive' } },
      { description: { contains: String(q), mode: 'insensitive' } },
    ];
  }

  const orderBy = (() => {
    switch (sort) {
      case 'popular':   return { enrollmentCount: 'desc' };
      case 'priceAsc':  return { price: 'asc' };
      case 'priceDesc': return { price: 'desc' };
      case 'rating':    return { rating: 'desc' };
      case 'newest':
      default:          return { createdAt: 'desc' };
    }
  })();

  const take = Math.min(Number(limit) || 12, 50);
  const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

  const [total, items] = await Promise.all([
    prisma.course.count({ where }),
    prisma.course.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        category: true,
        instructor: { select: { id: true, name: true, avatarUrl: true } },
      },
    }),
  ]);

  res.json({
    items,
    pagination: { total, page: Number(page), limit: take, totalPages: Math.ceil(total / take) },
  });
}

// GET /api/courses/:id
export async function getCourse(req, res) {
  const course = await prisma.course.findUnique({
    where: { id: req.params.id },
    include: {
      category: true,
      instructor: {
        select: { id: true, name: true, avatarUrl: true, instructorProfile: true },
      },
      reviews: {
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: { student: { select: { id: true, name: true, avatarUrl: true } } },
      },
    },
  });
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.json({ course });
}

// POST /api/courses  (Instructor)
export async function createCourse(req, res) {
  const body = CourseCreateSchema.parse(req.body);

  const course = await prisma.course.create({
    data: {
      ...body,
      slug: `${slugify(body.title)}-${Date.now().toString(36)}`,
      instructorId: req.user.id,
    },
  });
  res.status(201).json({ course });
}

// PUT /api/courses/:id  (Instructor, owner)
export async function updateCourse(req, res) {
  const existing = await prisma.course.findUnique({ where: { id: req.params.id } });
  if (!existing) return res.status(404).json({ error: 'Course not found' });
  if (existing.instructorId !== req.user.id) {
    return res.status(403).json({ error: 'You can only update your own course' });
  }
  const body = CourseCreateSchema.partial().parse(req.body);
  const course = await prisma.course.update({ where: { id: req.params.id }, data: body });
  res.json({ course });
}

// DELETE /api/courses/:id  (Instructor, owner)
export async function deleteCourse(req, res) {
  const existing = await prisma.course.findUnique({ where: { id: req.params.id } });
  if (!existing) return res.status(404).json({ error: 'Course not found' });
  if (existing.instructorId !== req.user.id) {
    return res.status(403).json({ error: 'You can only delete your own course' });
  }
  await prisma.course.delete({ where: { id: req.params.id } });
  res.status(204).end();
}

// GET /api/instructor/courses  (Instructor)
export async function listMyCourses(req, res) {
  const courses = await prisma.course.findMany({
    where: { instructorId: req.user.id },
    orderBy: { createdAt: 'desc' },
    include: { category: true, _count: { select: { enrollments: true } } },
  });
  res.json({ items: courses });
}
