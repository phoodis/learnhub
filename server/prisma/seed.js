// Optional seed data — run with `node prisma/seed.js`
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const CATEGORIES = [
  { name: 'Programming', slug: 'programming', iconName: 'code' },
  { name: 'Design', slug: 'design', iconName: 'palette' },
  { name: 'Business', slug: 'business', iconName: 'briefcase' },
  { name: 'Marketing', slug: 'marketing', iconName: 'megaphone' },
  { name: 'Photography', slug: 'photography', iconName: 'camera' },
  { name: 'Music', slug: 'music', iconName: 'music' },
];

async function main() {
  console.log('Seeding categories...');
  for (const c of CATEGORIES) {
    await prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
  }

  console.log('Seeding demo instructor + student...');
  const hash = await bcrypt.hash('password123', 10);

  const instructor = await prisma.user.upsert({
    where: { email: 'instructor@demo.com' },
    update: {},
    create: {
      email: 'instructor@demo.com',
      password: hash,
      name: 'Alex Teacher',
      role: 'INSTRUCTOR',
      instructorProfile: { create: { bio: 'Full-stack engineer & educator', expertise: 'Web Dev' } },
    },
  });

  await prisma.user.upsert({
    where: { email: 'student@demo.com' },
    update: {},
    create: {
      email: 'student@demo.com',
      password: hash,
      name: 'Sam Learner',
      role: 'STUDENT',
    },
  });

  console.log('Seeding sample course...');
  const prog = await prisma.category.findUnique({ where: { slug: 'programming' } });
  await prisma.course.upsert({
    where: { slug: 'react-from-zero' },
    update: {},
    create: {
      title: 'React from Zero to Hero',
      slug: 'react-from-zero',
      description: 'Learn React 18 with hooks, routing, and modern patterns.',
      price: 1290,
      level: 'BEGINNER',
      format: 'ONLINE',
      isPublished: true,
      categoryId: prog.id,
      instructorId: instructor.id,
      previewVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600',
    },
  });

  console.log('Done.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
