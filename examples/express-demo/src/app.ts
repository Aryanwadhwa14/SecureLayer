import express from 'express';
import { healthRouter } from './routes/health.js';
import { adminRouter } from './routes/admin.js';
import { ordersRouter } from './routes/orders.js';

export function createApp() {
  const app = express();
  app.use(express.json());

  app.use('/health', healthRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/orders', ordersRouter);

  return app;
}
