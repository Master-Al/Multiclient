import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ChatMessage, ChatMessageDocument } from './schemas/chat-message.schema';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(ChatMessage.name) private messageModel: Model<ChatMessageDocument>
  ) {}

  async saveMessage(payload: Partial<ChatMessage>) {
    const message = new this.messageModel(payload);
    return message.save();
  }

  async listByRoom(roomId: string) {
    return this.messageModel.find({ roomId }).sort({ createdAt: 1 }).exec();
  }
}
