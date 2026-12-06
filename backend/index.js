import Hospital from './models/Hospital.js';
import { env } from './config/env.js';

import express from 'express';
import mongoose from 'mongoose';
import mongoSanitize from 'express-mongo-sanitize';

import userRoutes from './routes/User/userRoutes.js';
import requestRoutes from './routes/Request/requestRoutes.js';
import hospitalRoutes from './routes/Hospital/hospitalRoutes.js';
import appointmentRoutes from './routes/Appointment/appointmentRoutes.js';
import alertRoutes from './routes/Alert/alertRoutes.js';
import profileRoutes from './routes/Profile/profileRoutes.js';
import donationRoutes from './routes/Donation/donationRoutes.js';

import {
  helmetMiddleware,
  corsMiddleware,
  generalLimiter,
  sanitizeDataMiddleware,
  genericErrorHandler,
  noCacheMiddleware,
} from './middleware/securityMiddleware.js';

const app = express();
let databaseStatus = 'starting';

function isDatabaseReady() {
  return databaseStatus === 'ready' && mongoose.connection.readyState === 1;
}

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ limit: '10kb', extended: true }));
app.use(mongoSanitize());
app.use(sanitizeDataMiddleware);
app.use(noCacheMiddleware);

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

app.use('/api/auth', userRoutes);
app.use('/api/auth', profileRoutes);
app.use('/api/requesters', requestRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/donations', donationRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(genericErrorHandler);

async function initializeDatabase() {
  try {
    await mongoose.connect(env.MONGODB_URI);
    await Hospital.createIndexes();
    databaseStatus = 'ready';
    console.log('✅ Database Connected');
  } catch (error) {
    databaseStatus = 'failed';
    console.error('❌ Database or hospital index initialization failed:', error.message);
  }
}

app.listen(env.PORT, '0.0.0.0', () => {
  console.log(`✅ Server Started at PORT ${env.PORT}`);
  console.log(`   - CORS: ${env.FRONTEND_URL}`);
});

void initializeDatabase();