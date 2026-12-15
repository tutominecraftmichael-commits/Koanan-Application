export declare const COMMUNITY_LIMITS: {
  contentMax: number; replyMax: number; promptMax: number; optionMax: number; optionsMax: number;
  questionsPerDay: number; checkinsPerDay: number; repliesPerDay: number; repliesPerPost: number;
};
export declare const COMMUNITY_REACTIONS: Array<'helpful' | 'support' | 'celebrate'>;
export declare const COMMUNITY_REMINDER: string;
export type CommunityTextRefusal = 'EMPTY' | 'TOO_LONG' | 'LINK' | 'MOCKING';
export declare function checkCommunityText(raw: string, max?: number, opts?: { allowEmpty?: boolean }):
  { ok: true; text: string } | { ok: false; reason: CommunityTextRefusal };
export declare function communityErrorMessage(reason: string | undefined): string;
export declare function cleanQuestionSnapshot(raw: unknown): { prompt: string; options?: string[]; exerciseType: string } | null;
export declare function classKey(label: string | undefined | null): string;
