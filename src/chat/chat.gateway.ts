import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MessagesService } from '../messages/messages.service';

@WebSocketGateway({ cors: true }) // allow CORS for local testing
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(private messagesService: MessagesService, private jwtService: JwtService) {}

  // ✅ Authentication on connection
async handleConnection(client: Socket) {
  try {
    const token = client.handshake.auth.token; // ✅ FIXED

    if (!token) {
      throw new Error('No token provided');
    }

    const payload = this.jwtService.verify(token);

    client.data.userId = payload.sub;
    console.log('User connected:', payload.email);

  } catch (err) {
    console.log('JWT ERROR:', err.message); // 🔥 better debugging
    client.disconnect();
  }
}

  // ✅ Send message event
  @SubscribeMessage('sendMessage')
  async handleMessage(
    @MessageBody() data: { toUserId: string; content: string },
    @ConnectedSocket() client: Socket,
  ) {
    const fromUserId = client.data.userId;
    const message = await this.messagesService.createMessage({
      fromUserId,
      toUserId: data.toUserId,
      content: data.content,
    });

    // Send message to the recipient if connected
    this.server.to(`user_${data.toUserId}`).emit('receiveMessage', message);
    return message;
  }

  // ✅ Join user room on connection
  @SubscribeMessage('join')
  handleJoin(@MessageBody() data: { userId: string }, @ConnectedSocket() client: Socket) {
    client.join(`user_${data.userId}`);
  }
}