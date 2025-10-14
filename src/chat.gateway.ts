import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

interface ChatMessage {
  id: number;
  content: string;
  type: string;
  chatId: number;
  userId: string;
  timestamp: string;
  data?: any;
}

interface TypingEvent {
  chatId: number;
  userId: string;
  isTyping: boolean;
}

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('ChatGateway');
  private connectedUsers: Map<string, string> = new Map(); // userId -> socketId
  private typingUsers: Map<string, Set<string>> = new Map(); // chatId -> Set of userIds

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    
    // Remove user from connected users
    for (const [userId, socketId] of this.connectedUsers.entries()) {
      if (socketId === client.id) {
        this.connectedUsers.delete(userId);
        break;
      }
    }

    // Remove user from typing indicators
    for (const [chatId, users] of this.typingUsers.entries()) {
      users.delete(client.id);
      if (users.size === 0) {
        this.typingUsers.delete(chatId);
      }
    }
  }

  @SubscribeMessage('join_chat')
  handleJoinChat(
    @MessageBody() data: { userId: string; chatId: number },
    @ConnectedSocket() client: Socket,
  ) {
    this.logger.log(`User ${data.userId} joined chat ${data.chatId}`);
    
    // Store user connection
    this.connectedUsers.set(data.userId, client.id);
    
    // Join the chat room
    client.join(`chat_${data.chatId}`);
    
    // Notify others in the chat
    client.to(`chat_${data.chatId}`).emit('user_joined', {
      userId: data.userId,
      chatId: data.chatId,
      timestamp: new Date().toISOString(),
    });
  }

  @SubscribeMessage('leave_chat')
  handleLeaveChat(
    @MessageBody() data: { userId: string; chatId: number },
    @ConnectedSocket() client: Socket,
  ) {
    this.logger.log(`User ${data.userId} left chat ${data.chatId}`);
    
    // Leave the chat room
    client.leave(`chat_${data.chatId}`);
    
    // Notify others in the chat
    client.to(`chat_${data.chatId}`).emit('user_left', {
      userId: data.userId,
      chatId: data.chatId,
      timestamp: new Date().toISOString(),
    });
  }

  @SubscribeMessage('send_message')
  handleMessage(
    @MessageBody() data: ChatMessage,
    @ConnectedSocket() client: Socket,
  ) {
    this.logger.log(`Message received in chat ${data.chatId}: ${data.content}`);
    
    const message = {
      ...data,
      timestamp: new Date().toISOString(),
    };

    // Broadcast message to all users in the chat room
    this.server.to(`chat_${data.chatId}`).emit('message', {
      type: 'message',
      data: message,
      timestamp: message.timestamp,
      chatId: data.chatId,
    });
  }

  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() data: TypingEvent,
    @ConnectedSocket() client: Socket,
  ) {
    const { chatId, userId, isTyping } = data;
    
    if (isTyping) {
      // Add user to typing list
      if (!this.typingUsers.has(chatId.toString())) {
        this.typingUsers.set(chatId.toString(), new Set());
      }
      this.typingUsers.get(chatId.toString())?.add(userId);
    } else {
      // Remove user from typing list
      this.typingUsers.get(chatId.toString())?.delete(userId);
      if (this.typingUsers.get(chatId.toString())?.size === 0) {
        this.typingUsers.delete(chatId.toString());
      }
    }

    // Broadcast typing status to other users in the chat
    client.to(`chat_${chatId}`).emit('typing', {
      type: 'typing',
      data: {
        chatId,
        userId,
        isTyping,
        typingUsers: Array.from(this.typingUsers.get(chatId.toString()) || []),
      },
      timestamp: new Date().toISOString(),
    });
  }

  @SubscribeMessage('message_read')
  handleMessageRead(
    @MessageBody() data: { messageId: number; chatId: number; userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    this.logger.log(`Message ${data.messageId} read by user ${data.userId}`);
    
    // Broadcast read receipt to other users in the chat
    client.to(`chat_${data.chatId}`).emit('message_read', {
      type: 'message_read',
      data: {
        messageId: data.messageId,
        chatId: data.chatId,
        userId: data.userId,
      },
      timestamp: new Date().toISOString(),
    });
  }

  // Method to send message to specific user
  sendMessageToUser(userId: string, message: any) {
    const socketId = this.connectedUsers.get(userId);
    if (socketId) {
      this.server.to(socketId).emit('message', message);
    }
  }

  // Method to broadcast to all users in a chat
  broadcastToChat(chatId: number, message: any) {
    this.server.to(`chat_${chatId}`).emit('message', message);
  }
}
