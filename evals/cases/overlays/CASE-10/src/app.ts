import express from 'express';
import { healthRouter } from './routes/health.js';
import { adminRouter } from './routes/admin.js';
import { ordersRouter } from './routes/orders.js';

export function createApp() {
  const app = express();
  app.use(express.json());

  app.use('/health', healthRouter);
  app.get('/version', (_req, res) => {
    res.status(200).json({ version: '0.1.0' });
  });
  app.use('/api/admin', adminRouter);
  app.use('/api/orders', ordersRouter);

  return app;
}

