import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

export interface CreateMessageDto {
  content: string;
  type: string;
  chatId: number;
  userId: string;
  data?: any;
}

export interface CreateChatDto {
  name?: string;
  userIds: string[];
  type: 'PRIVATE' | 'GROUP';
}

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async createChat(createChatDto: CreateChatDto) {
    return this.prisma.chat.create({
      data: {
        name: createChatDto.name,
        type: createChatDto.type,
        participants: {
          create: createChatDto.userIds.map(userId => ({
            userId,
            role: 'member',
          })),
        },
      },
      include: {
        participants: {
          include: {
            user: true,
          },
        },
        messages: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 50,
        },
      },
    });
  }

  async getChatById(chatId: number) {
    return this.prisma.chat.findUnique({
      where: { id: chatId },
      include: {
        participants: {
          include: {
            user: true,
          },
        },
        messages: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });
  }

  async getUserChats(userId: string) {
    return this.prisma.chat.findMany({
      where: {
        participants: {
          some: {
            userId,
          },
        },
      },
      include: {
        participants: {
          include: {
            user: true,
          },
        },
        messages: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 1,
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  }

  async createMessage(createMessageDto: CreateMessageDto) {
    const message = await this.prisma.message.create({
      data: {
        content: createMessageDto.content,
        type: createMessageDto.type,
        chatId: createMessageDto.chatId,
        userId: createMessageDto.userId,
        data: createMessageDto.data,
      },
      include: {
        user: true,
      },
    });

    // Update chat's last message and timestamp
    await this.prisma.chat.update({
      where: { id: createMessageDto.chatId },
      data: {
        lastMessage: createMessageDto.content,
        updatedAt: new Date(),
      },
    });

    return message;
  }

  async getChatMessages(chatId: number, page = 1, limit = 50) {
    const skip = (page - 1) * limit;
    
    return this.prisma.message.findMany({
      where: { chatId },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });
  }

  async markMessageAsRead(messageId: number, userId: string) {
    return this.prisma.messageRead.create({
      data: {
        messageId,
        userId,
        readAt: new Date(),
      },
    });
  }

  async getUnreadMessageCount(chatId: number, userId: string) {
    return this.prisma.message.count({
      where: {
        chatId,
        userId: {
          not: userId,
        },
        reads: {
          none: {
            userId,
          },
        },
      },
    });
  }

  async searchMessages(chatId: number, query: string) {
    return this.prisma.message.findMany({
      where: {
        chatId,
        content: {
          contains: query,
          mode: 'insensitive',
        },
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
