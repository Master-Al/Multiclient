import { Body, Controller, Get, Post } from '@nestjs/common';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { CreateRoleDto } from './dto/create-role.dto';
import { RbacService } from './rbac.service';

@Controller('roles')
export class RbacController {
  constructor(private rbacService: RbacService) {}

  @Get()
  @RequirePermissions('roles.manage')
  async list(@Tenant() tenant: any) {
    return this.rbacService.list(tenant.tenantId);
  }

  @Post()
  @RequirePermissions('roles.manage')
  async create(@Body() dto: CreateRoleDto, @Tenant() tenant: any) {
    return this.rbacService.create(tenant.tenantId, dto.name, dto.permissions);
  }
}
