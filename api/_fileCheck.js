/**
 * Contrôle du CONTENU réel d'un fichier envoyé en base64 (2026-11-30, audit sécurité du fondateur).
 * Le type annoncé par l'appli (« image/jpeg »…) ne suffit pas : un fichier renommé (programme, page web,
 * archive…) est refusé si ses premiers octets ne sont pas ceux d'une vraie image, d'un vrai PDF ou d'un vrai audio.
 * Aucun fichier n'est jamais enregistré : ils partent seulement à l'IA, puis sont oubliés.
 */

function headBytes(base64, count = 16) {
  const clean = String(base64 || '').replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
  // 24 caractères base64 = 18 octets : assez pour toutes les signatures ci-dessous
  const chunk = clean.slice(0, Math.ceil((count * 4) / 3 / 4) * 4 + 4);
  try {
    return Buffer.from(chunk, 'base64');
  } catch {
    return Buffer.alloc(0);
  }
}

const ascii = (b, start, len) => b.subarray(start, start + len).toString('latin1');

/** Famille réellement détectée : 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif' | 'image/heic' | 'application/pdf' | 'audio' | ''. */
export function detectFileType(base64) {
  const b = headBytes(base64);
  if (b.length < 4) return '';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b[0] === 0x89 && ascii(b, 1, 3) === 'PNG') return 'image/png';
  if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WEBP') return 'image/webp';
  if (ascii(b, 0, 4) === 'GIF8') return 'image/gif';
  if (ascii(b, 0, 5) === '%PDF-') return 'application/pdf';
  // Audios enregistrés par les téléphones : webm, ogg, mp4/m4a, mp3, aac, wav
  // Photos d'iPhone (HEIC/HEIF) : même enveloppe « ftyp » que les audios mp4, reconnues à leur marque
  if (ascii(b, 4, 4) === 'ftyp' && /^(heic|heix|hevc|heim|heis|mif1|msf1|heif)$/.test(ascii(b, 8, 4))) return 'image/heic';
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'audio';
  if (ascii(b, 0, 4) === 'OggS') return 'audio';
  if (ascii(b, 4, 4) === 'ftyp') return 'audio';
  if (ascii(b, 0, 3) === 'ID3') return 'audio';
  if (b[0] === 0xff && (b[1] & 0xe0) === 0xe0) return 'audio'; // trame MP3 / AAC (ADTS)
  if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WAVE') return 'audio';
  return '';
}

/** Vrai si le fichier est bien une image (jpeg, png, webp ; gif seulement si `allowGif`). */
export function isRealImage(base64, { allowGif = false } = {}) {
  const t = detectFileType(base64);
  return t === 'image/jpeg' || t === 'image/png' || t === 'image/webp' || (allowGif && t === 'image/gif');
}

export function isRealAudio(base64) {
  return detectFileType(base64) === 'audio';
}

/** Emploi du temps : PDF ou image. Renvoie le type réel (à envoyer à l'IA) ou '' si refusé. */
export function realDocumentType(base64) {
  const t = detectFileType(base64);
  return t === 'application/pdf' || t.startsWith('image/') ? t : '';
}
