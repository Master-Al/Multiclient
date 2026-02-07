import { Injectable, NestMiddleware } from '@nestjs/common';
import { TenantsService } from '../../tenants/tenants.service';
import { RequestWithTenant } from '../types/request-with-tenant';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(private tenantsService: TenantsService) {}

  async use(req: RequestWithTenant, _res: any, next: () => void) {
    const host = (req.headers.host || '').split(':')[0];
    const headerSlug = (req.headers['x-tenant-slug'] as string) || '';
    const headerId = (req.headers['x-tenant-id'] as string) || '';

    const isPlatformHost = host.startsWith('platform.') || host.startsWith('admin.');

    let tenantSlug = headerSlug;

    if (!tenantSlug && host && !isPlatformHost) {
      const parts = host.split('.');
      if (parts.length > 2) {
        tenantSlug = parts[0];
      } else if (host.includes('localhost')) {
        const maybeSubdomain = host.replace('.localhost', '');
        if (maybeSubdomain && maybeSubdomain !== 'localhost') {
          tenantSlug = maybeSubdomain;
        }
      }
    }

    if (isPlatformHost) {
      tenantSlug = '';
    }

    let resolvedTenantId = headerId || undefined;
    if (!resolvedTenantId && tenantSlug && !isPlatformHost) {
      const tenant = await this.tenantsService.findBySlug(tenantSlug);
      resolvedTenantId = tenant?.id;
    }

    req.tenant = {
      tenantId: resolvedTenantId,
      tenantSlug: tenantSlug || undefined,
      isPlatformRequest: isPlatformHost || !tenantSlug
    };

    next();
  }
}
