import { Controller, Get, Post } from '@nestjs/common';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { BillingService } from './billing.service';

@Controller('billing')
export class BillingController {
  constructor(private billingService: BillingService) {}

  @Get('invoices')
  @RequirePermissions('subscriptions.manage')
  async list(@Tenant() tenant: any) {
    return this.billingService.listInvoices(tenant.tenantId);
  }

  @Post('invoices')
  @RequirePermissions('subscriptions.manage')
  async generate(@Tenant() tenant: any) {
    return this.billingService.generateInvoice(tenant.tenantId);
  }
}
