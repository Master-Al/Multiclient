import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AuditLogDocument = AuditLog & Document;

@Schema({ timestamps: true })
export class AuditLog {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop()
  userId?: string;

  @Prop({ required: true })
  action!: string;

  @Prop({ required: true })
  entity!: string;

  @Prop()
  entityId?: string;

  @Prop({ type: Object, default: {} })
  metadata!: Record<string, any>;
}

export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);
