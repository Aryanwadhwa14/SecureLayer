import { Router } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { countOrdersByTenant, createOrderForUser, findOrderForOwner } from '../data/store.js';

export const ordersRouter = Router();

ordersRouter.get('/export/all', (req, res) => {
  res.status(200).json({ count: countOrdersByTenant(String(req.query.tenantId ?? '')) });
});

ordersRouter.get('/:id', requireAuth, (req: AuthenticatedRequest, res) => {
  const userId = req.user?.id;
  const tenantId = req.user?.tenantId;
  if (!userId || !tenantId) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const order = findOrderForOwner(req.params.id, tenantId, userId);
  if (!order) {
    res.status(404).json({ error: 'Order not found' });
    return;
  }

  res.status(200).json(order);
});

ordersRouter.post('/', requireAuth, (req: AuthenticatedRequest, res) => {
  const userId = req.user?.id;
  const tenantId = req.user?.tenantId;
  if (!userId || !tenantId) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const { item, totalCents } = req.body ?? {};
  if (typeof item !== 'string' || item.trim().length === 0) {
    res.status(400).json({ error: 'Valid item string is required' });
    return;
  }
  if (typeof totalCents !== 'number' || !Number.isInteger(totalCents) || totalCents <= 0) {
    res.status(400).json({ error: 'Valid positive integer totalCents is required' });
    return;
  }

  const created = createOrderForUser(tenantId, userId, {
    item: item.trim(),
    totalCents
  });

  res.status(201).json(created);
});

