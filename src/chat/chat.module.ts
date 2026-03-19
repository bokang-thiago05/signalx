import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { MessagesService } from '../messages/messages.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [AuthModule, ChatModule, PrismaModule], // ✅ brings JwtService
  providers: [ChatGateway, MessagesService],
})
export class ChatModule {}