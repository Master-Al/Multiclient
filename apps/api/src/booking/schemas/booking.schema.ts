import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BookingDocument = Booking & Document;

@Schema({ timestamps: true })
export class Booking {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  resourceId!: string;

  @Prop({ required: true })
  customerName!: string;

  @Prop({ required: true })
  slotId!: string;

  @Prop({ default: 'pending' })
  status!: 'pending' | 'approved' | 'rejected' | 'completed';

  @Prop({ default: 'unpaid' })
  paymentStatus!: 'unpaid' | 'paid' | 'refunded';
}

export const BookingSchema = SchemaFactory.createForClass(Booking);
