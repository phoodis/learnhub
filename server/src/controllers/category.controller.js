import { prisma } from '../services/prisma.js';

// GET /api/categories
export async function listCategories(req, res) {
  const items = await prisma.category.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { courses: true } } },
  });
  res.json({ items });
}
