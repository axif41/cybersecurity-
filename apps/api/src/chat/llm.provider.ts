export type LlmMessage = { role: 'user' | 'model'; content: string };
export abstract class LlmProvider { abstract complete(systemPrompt: string, messages: LlmMessage[]): Promise<string>; }
