import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PayrollRunDocument = PayrollRun & Document;

@Schema({ timestamps: true })
export class PayrollRun {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  period!: string;

  @Prop({ default: 'draft' })
  status!: 'draft' | 'approved' | 'paid';

  @Prop({ type: Array, default: [] })
  items!: Array<{
    employeeId: string;
    gross: number;
    deductions: number;
    net: number;
  }>;
}

export const PayrollRunSchema = SchemaFactory.createForClass(PayrollRun);
