import type { Request, Response, NextFunction } from 'express';
import { resolveSyntheticToken, type DemoUser } from '../data/store.js';

export interface AuthenticatedRequest extends Request {
  user?: DemoUser;
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.header('authorization');
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
  } else {
    const token = header.slice('Bearer '.length).trim();
    const user = resolveSyntheticToken(token);
    if (!user || !user.id || !user.tenantId) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }
    req.user = user;
  }

  next();
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({ error: 'Administrator role required' });
    return;
  }
  next();
}

