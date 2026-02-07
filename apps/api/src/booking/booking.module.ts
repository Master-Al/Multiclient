import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { Booking, BookingSchema } from './schemas/booking.schema';
import { Resource, ResourceSchema } from './schemas/resource.schema';
import { TimeSlot, TimeSlotSchema } from './schemas/time-slot.schema';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Resource.name, schema: ResourceSchema },
      { name: TimeSlot.name, schema: TimeSlotSchema },
      { name: Booking.name, schema: BookingSchema }
    ]),
    AuditModule
  ],
  controllers: [BookingController],
  providers: [BookingService]
})
export class BookingModule {}
