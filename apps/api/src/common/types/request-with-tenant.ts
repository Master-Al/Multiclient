import { Request } from 'express';

export type TenantContext = {
  tenantId?: string;
  tenantSlug?: string;
  isPlatformRequest: boolean;
};

export interface RequestWithTenant extends Request {
  tenant?: TenantContext;
  user?: any;
}
