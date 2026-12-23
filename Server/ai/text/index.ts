import type { ProviderAttempt } from '@/ai/failover.js';
import type { TextChatOptions } from '@/ai/types.js';
import {
  chatGemini,
  isGeminiTextConfigured,
  resolveGeminiTextModels,
} from './gemini.js';
import {
  chatGroq,
  isGroqTextConfigured,
  resolveGroqTextModel,
} from './groq.js';
import { chatOpenAi, isOpenAiTextConfigured } from './openai.js';

// OpenAI first, then Groq, then the Gemini models, each with its own quota.
export function buildTextChatProviders(
  options: TextChatOptions
): ProviderAttempt<string>[] {
  const groqModel = resolveGroqTextModel();
  return [
    {
      name: 'openai:gpt-4o-mini',
      isConfigured: isOpenAiTextConfigured,
      run: () => {
        return chatOpenAi(options);
      },
    },
    {
      name: `groq:${groqModel}`,
      isConfigured: isGroqTextConfigured,
      run: () => {
        return chatGroq(options);
      },
    },
    ...resolveGeminiTextModels().map((model) => {
      return {
        name: `gemini:${model}`,
        isConfigured: isGeminiTextConfigured,
        run: () => {
          return chatGemini({ ...options, model });
        },
      };
    }),
  ];
}
