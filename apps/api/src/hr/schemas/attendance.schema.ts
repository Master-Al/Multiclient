import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AttendanceDocument = Attendance & Document;

@Schema({ timestamps: true })
export class Attendance {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  employeeId!: string;

  @Prop({ required: true })
  date!: Date;

  @Prop()
  checkIn?: Date;

  @Prop()
  checkOut?: Date;

  @Prop({ default: 'present' })
  status!: 'present' | 'absent' | 'leave';
}

export const AttendanceSchema = SchemaFactory.createForClass(Attendance);
AttendanceSchema.index({ tenantId: 1, employeeId: 1, date: 1 }, { unique: true });
