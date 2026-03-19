import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async createMessage(data: { fromUserId: string; toUserId: string; content: string }) {
    return this.prisma.message.create({  // ✅ Now TypeScript sees `message`
      data: {
        fromUserId: data.fromUserId,
        toUserId: data.toUserId,
        content: data.content,
      },
    });
  }

  async getMessagesBetween(user1: string, user2: string) {
    return this.prisma.message.findMany({
      where: {
        OR: [
          { fromUserId: user1, toUserId: user2 },
          { fromUserId: user2, toUserId: user1 },
        ],
      },
      orderBy: { createdAt: 'asc' },
    });
  }
}