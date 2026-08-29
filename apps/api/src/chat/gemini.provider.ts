import { BadGatewayException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { LlmMessage, LlmProvider } from './llm.provider';
@Injectable()
export class GeminiProvider implements LlmProvider {
  async complete(systemPrompt: string, messages: LlmMessage[]) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new ServiceUnavailableException('Gemini is not configured. Set GEMINI_API_KEY.');
    const model = process.env.GEMINI_MODEL ?? 'gemini-2.0-flash';
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ system_instruction: { parts: [{ text: systemPrompt }] }, contents: messages.map(({ role, content }) => ({ role, parts: [{ text: content }] })), generationConfig: { temperature: 0.4, maxOutputTokens: 2048 } }),
    });
    if (!response.ok) throw new BadGatewayException(`Gemini request failed (${response.status})`);
    const data = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
    const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('').trim();
    if (!text) throw new BadGatewayException('Gemini returned no response');
    return text;
  }
}
