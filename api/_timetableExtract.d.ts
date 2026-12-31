export interface ExtractedClassTimetable {
  /** Nom de la classe tel qu'écrit sur le document (ex. « 2nde C », « LSTCF 1A »). */
  name: string;
  /** Emploi du temps de cette classe au format texte de Konan. */
  text: string;
  slotCount: number;
  subjectCount: number;
}

export interface StructuredTimetableResult {
  text: string;
  model?: string;
  classes: ExtractedClassTimetable[];
  chosenClass: string;
  warnings: string[];
}

export const STRUCTURED_MODELS: string[];
/** Modèles pour le LMD (le plus précis d'abord, avec plus de temps). */
export const LMD_MODELS: string[];
export const RESPONSE_SCHEMA: Record<string, unknown>;
export function thinkingConfigFor(model: string, options?: { multiPage?: boolean }): Record<string, unknown>;
export function pdfPageCount(base64: string): number;
export const FALLBACK_TEXT_MODELS: string[];
export function canonicalSubject(subject: string, label?: string): string;
export function isNonCourseLabel(text: string): boolean;
export function normalizeTime(value: string): string | null;
export function normalizeDay(value: string): string | null;
export function buildStructuredPrompt(format?: string, classHint?: string): string;
export function flattenClassCells(cls: unknown): Record<string, unknown>[];
export function serializeSlots(slots: unknown[], format?: string): string;
export function postProcessTimetable(json: unknown, format?: string, classHint?: string): StructuredTimetableResult;
export function extractTimetable(options: {
  apiKey: string;
  data: string;
  mimeType: string;
  format?: string;
  classHint?: string;
  models?: string[];
  onAnswer?: () => void;
  ai?: unknown;
}): Promise<StructuredTimetableResult | null>;
