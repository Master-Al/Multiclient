import { Controller, Get, Param } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Get('rooms/:roomId/messages')
  async list(@Param('roomId') roomId: string) {
    return this.chatService.listByRoom(roomId);
  }
}
