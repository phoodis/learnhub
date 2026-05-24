import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { env } from './config/env.js';
import authRoutes from './routes/auth.routes.js';
import courseRoutes, { instructorRouter } from './routes/course.routes.js';
import enrollmentRoutes from './routes/enrollment.routes.js';
import categoryRoutes from './routes/category.routes.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan(env.NODE_ENV === 'development' ? 'dev' : 'combined'));

// Health check
app.get('/health', (_req, res) => res.json({ ok: true, service: 'learnhub-api', ts: Date.now() }));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/instructor', instructorRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`[learnhub-api] listening on http://localhost:${env.PORT}`);
  console.log(`[learnhub-api] env: ${env.NODE_ENV}`);
});
