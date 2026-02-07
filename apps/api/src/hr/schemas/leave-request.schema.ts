import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type LeaveRequestDocument = LeaveRequest & Document;

@Schema({ timestamps: true })
export class LeaveRequest {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  employeeId!: string;

  @Prop({ required: true })
  from!: Date;

  @Prop({ required: true })
  to!: Date;

  @Prop({ default: 'pending' })
  status!: 'pending' | 'approved' | 'rejected';

  @Prop()
  reason?: string;
}

export const LeaveRequestSchema = SchemaFactory.createForClass(LeaveRequest);
