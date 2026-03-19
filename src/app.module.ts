import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ChatGateway } from './chat/chat.gateway';
import { MessagesService } from './messages/messages.service';
import { ChatModule } from './chat/chat.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, ChatModule],
  controllers: [AppController],
  providers: [AppService, ChatGateway, MessagesService],
})
export class AppModule {}
