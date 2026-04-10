import type { Response, NextFunction } from 'express';
import type { AuthRequest } from './auth.js';
import { AuditLog } from '../models/AuditLog.js';

export function auditLog(resource: string) {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    const originalJson = res.json;
    const { method, ip, user } = req;

    // We only care about mutations for auditing
    if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(method)) {
      res.json = function (data) {
        // Run audit logging after the response is sent or logically completed
        const resourceId = req.params.id || (data && data.data && data.data.id) || null;
        
        // Don't log sensitive body data directly, just summarize or log specific fields if safe
        const details = method === 'DELETE' ? null : JSON.stringify({
          params: req.params,
          // We could log req.body here but it might contain passwords. 
          // For now, just log that an action occurred on a resource.
        });

        AuditLog.create({
          userId: user?.sub || null,
          action: method,
          resource: resource,
          resourceId: String(resourceId),
          details,
          ipAddress: ip,
        }).catch(err => console.error('Failed to create audit log:', err));

        return originalJson.call(this, data);
      };
    }

    next();
  };
}
