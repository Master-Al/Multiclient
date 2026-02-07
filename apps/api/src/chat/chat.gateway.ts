import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({ namespace: '/chat', cors: true })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private presence = new Map<string, Set<string>>();

  constructor(private chatService: ChatService) {}

  handleConnection(client: Socket) {
    const tenantId = client.handshake.auth?.tenantId as string | undefined;
    if (tenantId) {
      const set = this.presence.get(tenantId) || new Set();
      set.add(client.id);
      this.presence.set(tenantId, set);
      this.server.emit('presence', { tenantId, count: set.size });
    }
  }

  handleDisconnect(client: Socket) {
    for (const [tenantId, set] of this.presence.entries()) {
      if (set.has(client.id)) {
        set.delete(client.id);
        this.server.emit('presence', { tenantId, count: set.size });
      }
    }
  }

  @SubscribeMessage('join')
  handleJoin(@MessageBody() body: { roomId: string }, @ConnectedSocket() client: Socket) {
    client.join(body.roomId);
    client.emit('joined', { roomId: body.roomId });
  }

  @SubscribeMessage('typing')
  handleTyping(@MessageBody() body: { roomId: string; userId: string }) {
    this.server.to(body.roomId).emit('typing', body);
  }

  @SubscribeMessage('message')
  async handleMessage(
    @MessageBody()
    body: { tenantId?: string; roomId: string; senderId: string; content: string },
    @ConnectedSocket() client: Socket
  ) {
    const tenantId = body.tenantId || (client.handshake.auth?.tenantId as string | undefined);
    if (!tenantId) {
      return;
    }
    const message = await this.chatService.saveMessage({ ...body, tenantId });
    this.server.to(body.roomId).emit('message', message);
    client.emit('delivered', { id: message.id });
  }
}
