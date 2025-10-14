import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';

@Module({
  imports: [],
  controllers: [AppController, TodoController, ChatController],
  providers: [AppService, PrismaService, TodoService, ChatService, ChatGateway],
})
export class AppModule {}
