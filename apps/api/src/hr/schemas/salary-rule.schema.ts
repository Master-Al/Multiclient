import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SalaryRuleDocument = SalaryRule & Document;

@Schema({ timestamps: true })
export class SalaryRule {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ default: 'fixed' })
  type!: 'fixed' | 'percentage';

  @Prop({ required: true })
  value!: number;

  @Prop({ default: 'earning' })
  category!: 'earning' | 'deduction';
}

export const SalaryRuleSchema = SchemaFactory.createForClass(SalaryRule);
