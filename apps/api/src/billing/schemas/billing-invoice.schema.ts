import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BillingInvoiceDocument = BillingInvoice & Document;

@Schema({ timestamps: true })
export class BillingInvoice {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  subscriptionId!: string;

  @Prop({ required: true })
  amount!: number;

  @Prop({ required: true })
  currency!: string;

  @Prop({ default: 'issued' })
  status!: 'issued' | 'paid' | 'void';

  @Prop()
  issuedAt?: Date;
}

export const BillingInvoiceSchema = SchemaFactory.createForClass(BillingInvoice);
