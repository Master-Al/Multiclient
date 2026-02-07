import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TimeSlotDocument = TimeSlot & Document;

@Schema({ timestamps: true })
export class TimeSlot {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  resourceId!: string;

  @Prop({ required: true })
  start!: Date;

  @Prop({ required: true })
  end!: Date;

  @Prop({ default: true })
  available!: boolean;
}

export const TimeSlotSchema = SchemaFactory.createForClass(TimeSlot);
