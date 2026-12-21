import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { fileURLToPath } from 'node:url';
import path from 'path';

import projectRoutes from './routes/projectRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { checkDatabaseConnection } from './config/db.js';

// Load environment variables from project root .env
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Rate limiting for contact form submissions
const contactRateLimit = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 10, // max 10 requests per window
  message: {
    success: false,
    error: 'Too many contact form submissions. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// CORS configuration
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing middleware
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Health check route
app.use('/api/health', healthRoutes);

// Projects route
app.use('/api/projects', projectRoutes);

// Contact route with rate limiting
app.use('/api/contact', contactRateLimit, contactRoutes);

// 404 handler - must come after all API routes
app.use(notFoundHandler);

// Centralized error handler - must be last
app.use(errorHandler);

async function startServer() {
  // Verify PostgreSQL connectivity before starting the server
  const dbResult = await checkDatabaseConnection();
  if (!dbResult.success) {
    console.error('Database connection failed:', dbResult.error);
    console.error('Database connectivity is required to start the server.');
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
    console.log(`Connected to database: ${dbResult.database} as ${dbResult.user}`);
  });
}

startServer();

export default app;
