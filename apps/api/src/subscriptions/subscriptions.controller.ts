import { Body, Controller, Get, Post } from '@nestjs/common';
import { AllowPlatform } from '../common/decorators/allow-platform.decorator';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { AssignPlanDto } from './dto/assign-plan.dto';
import { SubscriptionsService } from './subscriptions.service';

@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private subscriptionsService: SubscriptionsService) {}

  @Get('plans')
  @AllowPlatform()
  async listPlans() {
    return this.subscriptionsService.listPlans();
  }

  @Post('plans')
  @AllowPlatform()
  @RequirePermissions('subscriptions.manage')
  async createPlan(@Body() payload: any) {
    return this.subscriptionsService.createPlan(payload);
  }

  @Post('assign')
  @AllowPlatform()
  @RequirePermissions('subscriptions.manage')
  async assign(@Body() dto: AssignPlanDto) {
    return this.subscriptionsService.assignPlan(dto.tenantId, dto.planId);
  }

  @Get('current')
  async current(@Tenant() tenant: any) {
    return this.subscriptionsService.getSubscription(tenant.tenantId);
  }
}
