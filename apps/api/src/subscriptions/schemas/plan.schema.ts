import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PlanDocument = Plan & Document;

@Schema({ timestamps: true })
export class Plan {
  @Prop({ required: true })
  name!: string;

  @Prop({ default: 'monthly' })
  interval!: 'monthly' | 'yearly';

  @Prop({ type: [String], default: [] })
  modules!: string[];

  @Prop({ type: Object, default: {} })
  featureFlags!: Record<string, boolean>;

  @Prop({ default: 0 })
  price!: number;
}

export const PlanSchema = SchemaFactory.createForClass(Plan);
