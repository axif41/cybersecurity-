import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LlmProvider } from './llm.provider';
import { MENTOR_SYSTEM_PROMPT } from './mentor-prompt';
@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService, private readonly llm: LlmProvider) {}
  createSession(userId: string) { return this.prisma.chatSession.create({ data: { userId, title: 'New mentoring session' } }); }
  async messages(userId: string, id: string) {
    await this.owned(userId, id);
    return this.prisma.message.findMany({ where: { sessionId: id }, orderBy: { createdAt: 'asc' } });
  }
  async send(userId: string, id: string, content: string) {
    await this.owned(userId, id);
    await this.prisma.message.create({ data: { sessionId: id, role: 'USER', content } });
    const history = await this.prisma.message.findMany({ where: { sessionId: id }, orderBy: { createdAt: 'asc' }, take: 30 });
    const reply = await this.llm.complete(MENTOR_SYSTEM_PROMPT, history.map((item) => ({ role: item.role === 'ASSISTANT' ? 'model' : 'user', content: item.content })));
    return this.prisma.message.create({ data: { sessionId: id, role: 'ASSISTANT', content: reply } });
  }
  private async owned(userId: string, id: string) {
    const session = await this.prisma.chatSession.findFirst({ where: { id, userId } });
    if (!session) throw new NotFoundException('Chat session not found');
    return session;
  }
}
