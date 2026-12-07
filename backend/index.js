import Hospital from "./models/Hospital.js";

import { env } from './config/env.js';

import express from 'express';
import mongoose from 'mongoose';
import mongoSanitize from 'express-mongo-sanitize';

// Import all route files
import userRoutes from './routes/User/userRoutes.js';
import requestRoutes from './routes/Request/requestRoutes.js';
import hospitalRoutes from './routes/Hospital/hospitalRoutes.js';
import appointmentRoutes from './routes/Appointment/appointmentRoutes.js';
import alertRoutes from './routes/Alert/alertRoutes.js';
import profileRoutes from './routes/Profile/profileRoutes.js';
import donationRoutes from './routes/Donation/donationRoutes.js';
import pushRoutes from './routes/Push/pushRoutes.js';
import { startDevicePush } from './services/devicePush.js';

// Import security middleware
import { helmetMiddleware, corsMiddleware, generalLimiter, sanitizeDataMiddleware, genericErrorHandler, noCacheMiddleware } from './middleware/securityMiddleware.js';

const mongoString = env.MONGODB_URI;

// Verify critical environment variables
if (!mongoString || !env.JWT_SECRET) {
  console.error('❌ CRITICAL: Missing required environment variables (MONGODB_URI, JWT_SECRET)');
  process.exit(1);
}

const app = express();
let databaseStatus = 'starting';

function isDatabaseReady() {
  return databaseStatus === 'ready' && mongoose.connection.readyState === 1;
}

// Security headers (must be before any other middleware)
app.use(helmetMiddleware);

// CORS configuration
app.use(corsMiddleware);

// Parse request bodies
app.use(express.json({ limit: '10kb' })); // Limit payload size to prevent DOS
app.use(express.urlencoded({ limit: '10kb', extended: true }));

// Prevent NoSQL Injection by sanitizing data
app.use(mongoSanitize());

// Sanitize all input data
app.use(sanitizeDataMiddleware);

// Prevent caching of sensitive data
app.use(noCacheMiddleware);


// Report readiness without exposing database error details.
app.get('/health', (req, res) => {
  const ready = isDatabaseReady();
  res.status(ready ? 200 : 503).json({
    status: ready ? 'Backend OK' : 'Backend not ready',
    database: ready ? 'ready' : databaseStatus === 'ready' ? 'disconnected' : databaseStatus,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', generalLimiter, (req, res, next) => {
  if (!isDatabaseReady()) {
    return res.status(503).json({ error: 'Database unavailable' });
  }
  next();
});

// API Routes - Auth routes with stricter rate limiting applied in router
app.use('/api/auth', userRoutes);
app.use('/api/auth', profileRoutes);
app.use('/api/requesters', requestRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/push', pushRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(genericErrorHandler);

const PORT = env.PORT;

async function initializeDatabase() {
  try {
    await mongoose.connect(mongoString);
    await Hospital.createIndexes();
    databaseStatus = 'ready';
    startDevicePush();
    console.log('✅ Database Connected');
  } catch (error) {
    databaseStatus = 'failed';
    console.error('❌ Database or hospital index initialization failed:', error.message);
  }
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server Started at PORT ${PORT}`);
  console.log(`   - CORS: ${env.FRONTEND_URL}`);
});

void initializeDatabase();
