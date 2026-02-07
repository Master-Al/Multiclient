import { Controller, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { ObjectIdPipe } from '../common/pipes/objectid.pipe';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  @Get()
  async list(@Tenant() tenant: any, @CurrentUser() user: any) {
    return this.notificationsService.list(tenant.tenantId, user.id);
  }

  @Post(':id/read')
  async markRead(@Param('id', ObjectIdPipe) id: string) {
    return this.notificationsService.markRead(id);
  }
}
