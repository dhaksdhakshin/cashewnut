import { type ExtendedUIMessagePart } from 'cashewnut-shared/ai';

import { type ThinkingStepPart } from '@/ai/utils/thinkingStepPart';

export type AssistantMessageRenderItem =
  | {
      type: 'thinking-steps';
      parts: ThinkingStepPart[];
    }
  | {
      type: 'part';
      part: ExtendedUIMessagePart;
    };
