import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type InvoiceDocument = Invoice & Document;

@Schema({ timestamps: true })
export class Invoice {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  customerName!: string;

  @Prop({ required: true })
  total!: number;

  @Prop({ default: 'draft' })
  status!: 'draft' | 'sent' | 'paid' | 'overdue';

  @Prop({ type: Array, default: [] })
  items!: Array<{ description: string; qty: number; price: number }>;
}

export const InvoiceSchema = SchemaFactory.createForClass(Invoice);
