import { Body, Controller, Get, Post } from '@nestjs/common';
import { AllowPlatform } from '../common/decorators/allow-platform.decorator';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { TenantsService } from './tenants.service';

@Controller('tenants')
@AllowPlatform()
export class TenantsController {
  constructor(private tenantsService: TenantsService) {}

  @Get()
  @RequirePermissions('tenants.manage')
  async list() {
    return this.tenantsService.list();
  }

  @Post()
  @RequirePermissions('tenants.manage')
  async create(@Body() dto: CreateTenantDto) {
    return this.tenantsService.create(dto);
  }
}
