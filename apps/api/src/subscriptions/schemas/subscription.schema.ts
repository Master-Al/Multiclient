import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SubscriptionDocument = Subscription & Document;

@Schema({ timestamps: true })
export class Subscription {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  planId!: string;

  @Prop({ type: [String], default: [] })
  modules!: string[];

  @Prop({ default: 'active' })
  status!: 'active' | 'trialing' | 'expired' | 'canceled';

  @Prop()
  startedAt?: Date;

  @Prop()
  expiresAt?: Date;
}

export const SubscriptionSchema = SchemaFactory.createForClass(Subscription);
