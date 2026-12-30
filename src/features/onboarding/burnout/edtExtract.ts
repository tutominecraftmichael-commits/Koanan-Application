/**
 * Lecture de l'emploi du temps pour l'accueil anti-burnout : même chaîne que l'ancien accueil.
 * 1. Gemini côté serveur (/api/extract-timetable, appel n° 1 sur 2 du parcours) ;
 * 2. sinon, lecture locale (OCR / PDF) sur le téléphone.
 * Les services sont chargés à la demande pour garder l'accueil léger.
 */
import type { ExtractedPdfSchedule } from '../../../types';
import type { StructuredTimetableResult } from '../../../services/geminiExtractionService';
import type { EdtFormat } from './model';

export interface EdtReadResult {
  schedule: ExtractedPdfSchedule;
  /** Résultat brut de l'IA (classes trouvées dans le document), absent si lecture locale */
  ai: StructuredTimetableResult | null;
}

const MAX_FILE_SIZE = 15 * 1024 * 1024;

export class EdtReadError extends Error {}

export function checkEdtFile(file: File): string | null {
  const name = (file.name || '').toLowerCase();
  const isPdf = file.type === 'application/pdf' || name.endsWith('.pdf');
  const isImage = file.type.startsWith('image/') || /\.(png|jpe?g|webp|heic|heif|bmp)$/i.test(name);
  if (!isPdf && !isImage) return 'Ce fichier n’est pas une image. Choisis une photo (JPG, PNG) ou un PDF.';
  if (file.size > MAX_FILE_SIZE) return 'Ce fichier est trop lourd (15 Mo au maximum). Prends une photo plus légère.';
  return null;
}

/** Transforme le texte d'une classe (format KONAN) en créneaux propres. */
export async function parseEdtText(text: string, format: EdtFormat): Promise<ExtractedPdfSchedule> {
  const parser = await import('../../../services/pdfParserService');
  const parsed = parser.parseStructuredScheduleTruth(text.trim(), 'emploi_du_temps.txt', format);
  return { ...parsed, slots: parser.harmonizeAndDeduplicateSlots(parsed.slots) };
}

export async function readEdtFile(file: File, format: EdtFormat): Promise<EdtReadResult> {
  const problem = checkEdtFile(file);
  if (problem) throw new EdtReadError(problem);
  const name = (file.name || '').toLowerCase();
  const mimeType = file.type || (name.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');
  let limitReached = false;

  try {
    const gemini = await import('../../../services/geminiExtractionService');
    const base64 = await gemini.convertFileToBase64(file);
    const ai = await gemini.extraireEmploiDuTempsDetaille(base64, mimeType, format);
    if (ai?.text && ai.text.trim().length > 10) {
      const schedule = await parseEdtText(ai.text, format);
      if (schedule.slots.length > 0) return { schedule, ai };
    }
  } catch (err) {
    console.warn('[Accueil] Lecture IA impossible, lecture locale :', (err as Error)?.message || err);
    limitReached = Boolean((err as { limitReached?: boolean })?.limitReached);
  }

  try {
    const parser = await import('../../../services/pdfParserService');
    const local = await parser.parseTimetableDocument(file, undefined, format);
    if (local?.slots?.length) return { schedule: { ...local, slots: parser.harmonizeAndDeduplicateSlots(local.slots) }, ai: null };
  } catch (err) {
    console.warn('[Accueil] Lecture locale impossible :', (err as Error)?.message || err);
  }

  if (limitReached) throw new EdtReadError('J’ai déjà lu beaucoup d’emplois du temps, je ne peux pas lire le tien maintenant. Donne-moi plutôt tes horaires moyens.');
  throw new EdtReadError('Je n’arrive pas à lire cet emploi du temps. Reprends la photo bien à plat, avec plus de lumière, ou donne-moi tes horaires moyens.');
}

/** Exemple intégré (développement seulement) : tester l'écran sans appeler Gemini. */
export async function demoEdt(): Promise<EdtReadResult> {
  const parser = await import('../../../services/pdfParserService');
  const demo = parser.loadDemoPdfTemplate('pdf-lycee-john-wesley');
  return { schedule: { ...demo, slots: parser.harmonizeAndDeduplicateSlots(demo.slots) }, ai: null };
}
