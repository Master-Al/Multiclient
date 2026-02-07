import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ResourceDocument = Resource & Document;

@Schema({ timestamps: true })
export class Resource {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ default: 'service' })
  type!: 'service' | 'room' | 'asset';

  @Prop({ default: true })
  active!: boolean;
}

export const ResourceSchema = SchemaFactory.createForClass(Resource);
