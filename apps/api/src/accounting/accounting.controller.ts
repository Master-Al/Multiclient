import { Body, Controller, Get, Post } from '@nestjs/common';
import { RequireModules } from '../common/decorators/modules.decorator';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { AccountingService } from './accounting.service';

@Controller('accounting')
@RequireModules('accounting')
export class AccountingController {
  constructor(private accountingService: AccountingService) {}

  @Get('accounts')
  @RequirePermissions('accounting.read')
  listAccounts(@Tenant() tenant: any) {
    return this.accountingService.listAccounts(tenant.tenantId);
  }

  @Post('accounts')
  @RequirePermissions('accounting.manage')
  createAccount(@Tenant() tenant: any, @Body() body: any) {
    return this.accountingService.createAccount(tenant.tenantId, body);
  }

  @Get('journal')
  @RequirePermissions('accounting.read')
  listJournal(@Tenant() tenant: any) {
    return this.accountingService.listJournal(tenant.tenantId);
  }

  @Post('journal')
  @RequirePermissions('accounting.manage')
  createJournal(@Tenant() tenant: any, @Body() body: any) {
    return this.accountingService.createJournal(tenant.tenantId, body);
  }

  @Get('invoices')
  @RequirePermissions('accounting.read')
  listInvoices(@Tenant() tenant: any) {
    return this.accountingService.listInvoices(tenant.tenantId);
  }

  @Post('invoices')
  @RequirePermissions('accounting.manage')
  createInvoice(@Tenant() tenant: any, @Body() body: any) {
    return this.accountingService.createInvoice(tenant.tenantId, body);
  }

  @Get('expenses')
  @RequirePermissions('accounting.read')
  listExpenses(@Tenant() tenant: any) {
    return this.accountingService.listExpenses(tenant.tenantId);
  }

  @Post('expenses')
  @RequirePermissions('accounting.manage')
  createExpense(@Tenant() tenant: any, @Body() body: any) {
    return this.accountingService.createExpense(tenant.tenantId, body);
  }
}
