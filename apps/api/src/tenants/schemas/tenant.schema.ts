import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TenantDocument = Tenant & Document;

@Schema({ timestamps: true })
export class Tenant {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, unique: true, index: true })
  slug!: string;

  @Prop({ default: 'active' })
  status!: 'active' | 'inactive' | 'suspended';

  @Prop()
  ownerEmail?: string;

  @Prop()
  defaultTimezone?: string;
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);
