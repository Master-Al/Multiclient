import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking, BookingDocument } from './schemas/booking.schema';
import { Resource, ResourceDocument } from './schemas/resource.schema';
import { TimeSlot, TimeSlotDocument } from './schemas/time-slot.schema';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class BookingService {
  constructor(
    @InjectModel(Resource.name) private resourceModel: Model<ResourceDocument>,
    @InjectModel(TimeSlot.name) private slotModel: Model<TimeSlotDocument>,
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    private auditService: AuditService
  ) {}

  listResources(tenantId: string) {
    return this.resourceModel.find({ tenantId }).exec();
  }

  createResource(tenantId: string, payload: Partial<Resource>) {
    return this.resourceModel.create({ ...payload, tenantId });
  }

  listSlots(tenantId: string) {
    return this.slotModel.find({ tenantId }).exec();
  }

  createSlot(tenantId: string, payload: Partial<TimeSlot>) {
    return this.slotModel.create({ ...payload, tenantId });
  }

  listBookings(tenantId: string) {
    return this.bookingModel.find({ tenantId }).exec();
  }

  createBooking(tenantId: string, payload: Partial<Booking>) {
    return this.bookingModel.create({ ...payload, tenantId, status: 'pending' }).then((booking) => {
      this.auditService.log({
        tenantId,
        action: 'booking.create',
        entity: 'Booking',
        entityId: booking.id
      });
      return booking;
    });
  }

  approveBooking(tenantId: string, id: string, status: 'approved' | 'rejected') {
    return this.bookingModel.findOneAndUpdate(
      { _id: id, tenantId },
      { status },
      { new: true }
    );
  }
}
