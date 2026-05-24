import { z } from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../services/prisma.js';
import { env } from '../config/env.js';

const RoleEnum = z.enum(['STUDENT', 'INSTRUCTOR']);

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(1),
  role: RoleEnum.default('STUDENT'),
  // optional instructor fields
  bio: z.string().optional(),
  expertise: z.string().optional(),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function signToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role, email: user.email },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN },
  );
}

function publicUser(u) {
  // never leak password
  const { password, ...rest } = u;
  return rest;
}

// POST /api/auth/register
export async function register(req, res) {
  const body = RegisterSchema.parse(req.body);

  const exists = await prisma.user.findUnique({ where: { email: body.email } });
  if (exists) return res.status(409).json({ error: 'Email already registered' });

  const hashed = await bcrypt.hash(body.password, env.BCRYPT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      email: body.email,
      password: hashed,
      name: body.name,
      role: body.role,
      instructorProfile:
        body.role === 'INSTRUCTOR'
          ? { create: { bio: body.bio ?? '', expertise: body.expertise ?? '' } }
          : undefined,
    },
    include: { instructorProfile: true },
  });

  const token = signToken(user);
  res.status(201).json({ user: publicUser(user), token });
}

// POST /api/auth/login
export async function login(req, res) {
  const { email, password } = LoginSchema.parse(req.body);

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: 'Invalid email or password' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: 'Invalid email or password' });

  const token = signToken(user);
  res.json({ user: publicUser(user), token });
}

// GET /api/auth/me
export async function me(req, res) {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    include: { instructorProfile: true },
  });
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user: publicUser(user) });
}
