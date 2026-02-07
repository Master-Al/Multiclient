import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { RequireModules } from '../common/decorators/modules.decorator';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { BookingService } from './booking.service';

@Controller('booking')
@RequireModules('booking')
export class BookingController {
  constructor(private bookingService: BookingService) {}

  @Get('resources')
  @RequirePermissions('booking.read')
  listResources(@Tenant() tenant: any) {
    return this.bookingService.listResources(tenant.tenantId);
  }

  @Post('resources')
  @RequirePermissions('booking.manage')
  createResource(@Tenant() tenant: any, @Body() body: any) {
    return this.bookingService.createResource(tenant.tenantId, body);
  }

  @Get('slots')
  @RequirePermissions('booking.read')
  listSlots(@Tenant() tenant: any) {
    return this.bookingService.listSlots(tenant.tenantId);
  }

  @Post('slots')
  @RequirePermissions('booking.manage')
  createSlot(@Tenant() tenant: any, @Body() body: any) {
    return this.bookingService.createSlot(tenant.tenantId, body);
  }

  @Get('reservations')
  @RequirePermissions('booking.read')
  listBookings(@Tenant() tenant: any) {
    return this.bookingService.listBookings(tenant.tenantId);
  }

  @Post('reservations')
  @RequirePermissions('booking.manage')
  createBooking(@Tenant() tenant: any, @Body() body: any) {
    return this.bookingService.createBooking(tenant.tenantId, body);
  }

  @Post('reservations/:id/approve')
  @RequirePermissions('booking.manage')
  approveBooking(@Tenant() tenant: any, @Param('id') id: string) {
    return this.bookingService.approveBooking(tenant.tenantId, id, 'approved');
  }

  @Post('reservations/:id/reject')
  @RequirePermissions('booking.manage')
  rejectBooking(@Tenant() tenant: any, @Param('id') id: string) {
    return this.bookingService.approveBooking(tenant.tenantId, id, 'rejected');
  }
}
