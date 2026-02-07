import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { MODULES_KEY } from '../decorators/modules.decorator';
import { SubscriptionsService } from '../../subscriptions/subscriptions.service';
import { RequestWithTenant } from '../types/request-with-tenant';

@Injectable()
export class ModulesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private subscriptionsService: SubscriptionsService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = this.reflector.getAllAndOverride<string[]>(MODULES_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    if (!required || required.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithTenant>();
    const tenant = request.tenant;

    if (!tenant || !tenant.tenantId) {
      return false;
    }

    return this.subscriptionsService.hasModules(tenant.tenantId, required);
  }
}
