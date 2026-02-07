import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { ObjectIdPipe } from '../common/pipes/objectid.pipe';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @RequirePermissions('users.read')
  async list(@Tenant() tenant: any) {
    return this.usersService.listByTenant(tenant.tenantId);
  }

  @Post()
  @RequirePermissions('users.manage')
  async create(@Body() dto: CreateUserDto, @Tenant() tenant: any) {
    return this.usersService.create({ ...dto, tenantId: tenant.tenantId });
  }

  @Post(':id/roles')
  @RequirePermissions('users.manage')
  async updateRoles(
    @Param('id', ObjectIdPipe) id: string,
    @Body() body: { roles: string[]; permissions: string[] }
  ) {
    return this.usersService.updateRoles(id, body.roles || [], body.permissions || []);
  }
}
