import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ExpenseDocument = Expense & Document;

@Schema({ timestamps: true })
export class Expense {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  vendor!: string;

  @Prop({ required: true })
  amount!: number;

  @Prop({ required: true })
  date!: Date;

  @Prop()
  category?: string;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
