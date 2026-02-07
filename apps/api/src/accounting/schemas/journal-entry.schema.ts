import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type JournalEntryDocument = JournalEntry & Document;

@Schema({ timestamps: true })
export class JournalEntry {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  date!: Date;

  @Prop({ required: true })
  memo!: string;

  @Prop({ type: Array, default: [] })
  lines!: Array<{ accountId: string; debit: number; credit: number }>;
}

export const JournalEntrySchema = SchemaFactory.createForClass(JournalEntry);
