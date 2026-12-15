export type ParentRole = 'Maman' | 'Papa' | 'Famille';
export type ParentIntentId = 'soutenir' | 'feliciter' | 'force';
export declare const PARENT_ROLES: ParentRole[];
export declare const PARENT_INTENTS: Array<{ id: ParentIntentId; emoji: string; label: string; messages: string[] }>;
export declare const PARENT_SEND_COOLDOWN_MS: number;
export declare const PARENT_MAX_ENCOURAGEMENTS: number;
export declare function parentMessage(intentId: string, variant?: number): string | null;
export declare function senderLine(role: string): string;
export declare function isParentToken(t: unknown): boolean;
