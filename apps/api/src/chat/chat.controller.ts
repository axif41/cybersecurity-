import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ChatService } from './chat.service';
import { SendMessageDto } from './chat.dto';
@Controller('chat/sessions') @UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chat: ChatService) {}
  @Post() create(@CurrentUser() user: { sub: string }) { return this.chat.createSession(user.sub); }
  @Get(':id/messages') messages(@CurrentUser() user: { sub: string }, @Param('id') id: string) { return this.chat.messages(user.sub, id); }
  @Post(':id/messages') @Throttle({ default: { limit: 15, ttl: 60_000 } }) send(@CurrentUser() user: { sub: string }, @Param('id') id: string, @Body() dto: SendMessageDto) { return this.chat.send(user.sub, id, dto.content); }
}
