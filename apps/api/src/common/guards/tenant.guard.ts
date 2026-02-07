import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ALLOW_PLATFORM_KEY } from '../decorators/allow-platform.decorator';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { RequestWithTenant } from '../types/request-with-tenant';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass()
    ]);
    if (isPublic) {
      return true;
    }

    const allowPlatform = this.reflector.getAllAndOverride<boolean>(ALLOW_PLATFORM_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    const request = context.switchToHttp().getRequest<RequestWithTenant>();
    const tenant = request.tenant;

    if (!tenant) {
      return false;
    }

    if (allowPlatform && tenant.isPlatformRequest) {
      return true;
    }

    return Boolean(tenant.tenantId);
  }
}
