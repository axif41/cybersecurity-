import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { GeminiProvider } from './gemini.provider';
import { LlmProvider } from './llm.provider';
@Module({ imports: [AuthModule], controllers: [ChatController], providers: [ChatService, GeminiProvider, { provide: LlmProvider, useExisting: GeminiProvider }] })
export class ChatModule {}
