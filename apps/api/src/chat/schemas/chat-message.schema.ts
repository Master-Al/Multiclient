import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ChatMessageDocument = ChatMessage & Document;

@Schema({ timestamps: true })
export class ChatMessage {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  roomId!: string;

  @Prop({ required: true })
  senderId!: string;

  @Prop({ required: true })
  content!: string;

  @Prop({ type: [String], default: [] })
  attachments!: string[];

  @Prop({ default: 'sent' })
  status!: 'sent' | 'delivered' | 'read';
}

export const ChatMessageSchema = SchemaFactory.createForClass(ChatMessage);
