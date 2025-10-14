import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import type { CreateMessageDto, CreateChatDto } from './chat.service';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';

@Controller('chat')
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly chatGateway: ChatGateway,
  ) {}

  @Post()
  async createChat(@Body() createChatDto: CreateChatDto) {
    return this.chatService.createChat(createChatDto);
  }

  @Get()
  async getUserChats(@Request() req) {
    // In a real app, you'd get userId from JWT token
    const userId = req.user?.id || 'current-user';
    return this.chatService.getUserChats(userId);
  }

  @Get(':id')
  async getChatById(@Param('id') id: string) {
    return this.chatService.getChatById(+id);
  }

  @Get(':id/messages')
  async getChatMessages(
    @Param('id') id: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '50',
  ) {
    return this.chatService.getChatMessages(+id, +page, +limit);
  }

  @Post(':id/messages')
  async createMessage(
    @Param('id') chatId: string,
    @Body() createMessageDto: Omit<CreateMessageDto, 'chatId'>,
    @Request() req,
  ) {
    // In a real app, you'd get userId from JWT token
    const userId = req.user?.id || 'current-user';
    
    const message = await this.chatService.createMessage({
      ...createMessageDto,
      chatId: +chatId,
      userId,
    });

    // Broadcast message via WebSocket
    this.chatGateway.broadcastToChat(+chatId, {
      type: 'message',
      data: message,
      timestamp: new Date().toISOString(),
      chatId: +chatId,
    });

    return message;
  }

  @Post('messages/:messageId/read')
  async markMessageAsRead(
    @Param('messageId') messageId: string,
    @Request() req,
  ) {
    // In a real app, you'd get userId from JWT token
    const userId = req.user?.id || 'current-user';
    
    const readReceipt = await this.chatService.markMessageAsRead(+messageId, userId);
    
    // Broadcast read receipt via WebSocket
    this.chatGateway.broadcastToChat(readReceipt.messageId, {
      type: 'message_read',
      data: {
        messageId: +messageId,
        userId,
        readAt: readReceipt.readAt,
      },
      timestamp: new Date().toISOString(),
    });

    return readReceipt;
  }

  @Get(':id/unread-count')
  async getUnreadCount(@Param('id') chatId: string, @Request() req) {
    // In a real app, you'd get userId from JWT token
    const userId = req.user?.id || 'current-user';
    return this.chatService.getUnreadMessageCount(+chatId, userId);
  }

  @Get(':id/search')
  async searchMessages(
    @Param('id') chatId: string,
    @Query('q') query: string,
  ) {
    return this.chatService.searchMessages(+chatId, query);
  }
}
