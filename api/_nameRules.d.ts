export declare const NAME_CHANGE_COOLDOWN_DAYS: number;
export declare function nextNameChangeAt(lastChangeIso: string | undefined | null, nowMs?: number): number | null;
export declare function hasBannedWord(text: string, allowed?: Set<string>): boolean;
export declare function firstNameOf(name: string | undefined | null): string;
export declare function checkStudentName(raw: string): { ok: true; name: string } | { ok: false; reason: string };
