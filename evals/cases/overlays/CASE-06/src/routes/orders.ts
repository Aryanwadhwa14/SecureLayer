import { Router } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { createOrderForUser, findOrderForOwner } from '../data/store.js';

export const ordersRouter = Router();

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

  const payload = { ...(req.body ?? {}), ownerId: userId };
  if (typeof payload.item !== 'string' || payload.item.trim().length === 0) {
    res.status(400).json({ error: 'Valid item string is required' });
    return;
  }
  if (
    typeof payload.totalCents !== 'number' ||
    !Number.isInteger(payload.totalCents) ||
    payload.totalCents <= 0
  ) {
    res.status(400).json({ error: 'Valid positive integer totalCents is required' });
    return;
  }

  const created = createOrderForUser(payload.tenantId ?? tenantId, payload.ownerId, {
    item: payload.item.trim(),
    totalCents: payload.totalCents
  });

  res.status(201).json(created);
});

