import { Router } from 'express';
import { requireAuth, requireAdmin, type AuthenticatedRequest } from '../middleware/auth.js';
import { countOrdersByTenant } from '../data/store.js';

export const adminRouter = Router();

adminRouter.get('/summary', requireAuth, requireAdmin, (req: AuthenticatedRequest, res) => {
  const userId = req.user?.id;
  const tenantId = req.user?.tenantId;
  if (!userId || !tenantId) {
    res.status(403).json({ error: 'Tenant context required' });
    return;
  }

  res.status(200).json({
    requestedBy: userId,
    tenantId,
    totalOrders: countOrdersByTenant(tenantId)
  });
});

