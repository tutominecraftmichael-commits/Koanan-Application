/**
 * Personnage KONAN (cube) : poses générées par Gemini à partir du dessin de référence du fondateur,
 * comme pour la peluche KONÉ (fondateur 2026-12-14 : « fais comme pour Koné »).
 *
 *   node scripts/generateKonanFrames.mjs --master            → scripts/konan-char-src/master.png (version propre, fond blanc)
 *   node scripts/generateKonanFrames.mjs --poses=salut,pouce → une image par pose, dessinée à partir de master.png
 *   node scripts/generateKonanFrames.mjs --addwatch=salut    → retouche : ajoute seulement la montre (peut rajouter un bras : vérifier)
 *   node scripts/generateKonanFrames.mjs --cut               → fond blanc retiré, cadre commun, WebP 640 px dans public/konan-char/*.webp
 *
 * Dessin de référence du fondateur : scripts/konan-char-src/reference.jpg (validé le 2026-12-14).
 *
 * Coût ≈ 0,05 $ par image (crédit Gemini). Clé GEMINI_API_KEY lue dans .env.local, jamais affichée.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'konan-char');
// Les PNG sources (3 Mo) restent hors de public/ : seuls les WebP partent dans l'appli
const SRC = join(ROOT, 'scripts', 'konan-char-src');
mkdirSync(SRC, { recursive: true });

const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? 'true']; }));

function apiKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  const env = readFileSync(join(ROOT, '.env.local'), 'utf8');
  const m = env.match(/^GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/m);
  if (!m) throw new Error('GEMINI_API_KEY absente de .env.local');
  return m[1].trim();
}

const STYLE = 'Keep EXACTLY the same character design and art style as the reference: a blue cube character (the cube IS his head and body), '
  + 'a dark-blue letter K on the top face and a big dark-blue K on the left side face, his face on the front face (big round white eyes with black pupils, '
  + 'thick black eyebrows, friendly smile), thin blue noodle arms and legs, big white cartoon gloves, a black smartwatch on his wrist, '
  + 'blue-and-white high-top sneakers, thick clean black outlines, flat clean 2D cartoon colors, crisp and sharp. '
  + 'Friendly, cool and confident expression (never scary, never creepy, never babyish). '
  + 'Full body visible, centered, with empty margin all around. Plain pure white background (#FFFFFF), no floor, no shadow, no scenery. '
  + 'No text anywhere except the K letters on the cube.';

// La montre est sa signature : toujours visible au poignet du bras situé à DROITE de l'image (fondateur 2026-12-14).
const WATCH = 'IMPORTANT: the black smartwatch must stay clearly visible on the wrist of the arm on the RIGHT side of the image, exactly like in the reference.';

const POSES = {
  repos: 'Pose: standing relaxed, both arms down along his sides, gloves relaxed, warm friendly smile with mouth closed, looking straight at the viewer.',
  salut: `Pose: waving hello with the arm on the RIGHT side of the image raised high (open white glove, palm facing the viewer, the black smartwatch clearly visible on that raised wrist), the other arm relaxed down, big happy smile, looking at the viewer. ${WATCH}`,
  explique: `Pose: explaining a lesson like a friendly teacher: the arm on the RIGHT side of the image raised at shoulder height with the index finger pointing up, and a black smartwatch band drawn around that raised wrist just below the white glove cuff (same watch as the reference, clearly visible); the other hand open palm up at waist height; confident smile, looking at the viewer. Exactly two arms.`,
  reflechit: 'Pose: thinking: one gloved hand under his chin, the other arm crossed under it, eyes looking up to the side, small thoughtful smile.',
  pouce: 'Pose: giving a big thumbs up with one hand toward the viewer, winking one eye, confident smile.',
  bravo: `Pose: celebrating: both arms raised high in the air with open hands, very happy open smile, eyes joyful; both arms attached to the sides of the cube (never crossing in front of the K). ${WATCH}`,
  encourage: `Pose: encouraging: he has exactly TWO arms, both opened wide to the sides with open palms up toward the viewer (one arm on each side of the cube); the black smartwatch is worn on the wrist of the open arm on the RIGHT side of the image; warm kind smile, eyebrows slightly raised, as if saying "you can do it". Exactly two arms and two hands, no extra limbs.`,
  montre: 'Pose: pointing with his index finger at the smartwatch on his other wrist, as in the reference image, smiling at the viewer.',
};

async function gen(parts, label) {
  const { GoogleGenAI } = await import(pathToFileURL(join(ROOT, 'node_modules', '@google', 'genai', 'dist', 'node', 'index.mjs')).href);
  const ai = new GoogleGenAI({ apiKey: apiKey() });
  for (let i = 1; i <= 3; i++) {
    try {
      const r = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image',
        contents: [{ role: 'user', parts }],
        config: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '3:4' } },
      });
      const p = r.candidates?.[0]?.content?.parts?.find((x) => x.inlineData?.data);
      if (p) return Buffer.from(p.inlineData.data, 'base64');
      console.log(`  ${label} : pas d'image (essai ${i})`);
    } catch (e) {
      console.log(`  ${label} : essai ${i} raté (${String(e?.status || e?.message || e).slice(0, 90)})`);
    }
    await new Promise((r) => setTimeout(r, 3000 * i));
  }
  return null;
}

const img = (file, mime) => ({ inlineData: { mimeType: mime, data: readFileSync(file).toString('base64') } });

if (args.master) {
  const ref = join(SRC, 'reference.jpg');
  const out = await gen([img(ref, 'image/jpeg'), { text: `This is KONAN, the official mascot of a study app for high-school students. Redraw this exact same character in high quality. ${POSES.repos} ${STYLE}` }], 'master');
  if (out) { writeFileSync(join(SRC, 'master.png'), out); console.log('master.png OK'); }
}

if (args.poses) {
  const master = join(SRC, 'master.png');
  if (!existsSync(master)) throw new Error('Lance d’abord --master');
  for (const name of String(args.poses).split(',').map((s) => s.trim()).filter(Boolean)) {
    if (!POSES[name]) { console.log(`pose inconnue : ${name}`); continue; }
    const out = await gen([img(master, 'image/png'), { text: `This is KONAN, the official mascot. Draw the SAME character, same size and same place in the frame, changing ONLY his pose and expression. ${POSES[name]} ${STYLE}` }], name);
    if (out) { writeFileSync(join(SRC, `${name}.png`), out); console.log(`${name}.png OK`); }
  }
}

// Retouche : ajoute seulement la montre sur une pose déjà réussie (sans rien changer d'autre)
if (args.addwatch) {
  for (const name of String(args.addwatch).split(',').map((s) => s.trim()).filter(Boolean)) {
    const file = join(SRC, `${name}.png`);
    const out = await gen([img(file, 'image/png'), img(join(SRC, 'master.png'), 'image/png'), { text: 'Edit the FIRST image only: keep everything exactly identical (pose, face, colors, size, position, background), and simply add the same black smartwatch as in the second image around the wrist of the arm on the RIGHT side of the first image, just below the white glove cuff. Do not add or remove any limb. Pure white background.' }], name);
    if (out) { writeFileSync(file, out); console.log(`${name}.png montre ajoutée`); }
  }
}

if (args.cut) {
  // Fond blanc retiré par remplissage depuis les bords (le blanc des gants, entouré de noir, reste), puis WebP
  const py = `
import sys, os
from PIL import Image, ImageFilter
from collections import deque
src, out = sys.argv[1], sys.argv[2]
done = {}
for name in sorted(os.listdir(src)):
    if not name.endswith('.png'): continue
    im = Image.open(os.path.join(src, name)).convert('RGBA')
    w, h = im.size
    px = im.load()
    seen = bytearray(w * h)
    q = deque()
    def white(p): return p[0] > 232 and p[1] > 232 and p[2] > 232
    for x in range(w):
        for y in (0, h - 1): q.append((x, y))
    for y in range(h):
        for x in (0, w - 1): q.append((x, y))
    while q:
        x, y = q.popleft()
        i = y * w + x
        if seen[i]: continue
        seen[i] = 1
        if not white(px[x, y]): continue
        px[x, y] = (255, 255, 255, 0)
        if x > 0: q.append((x - 1, y))
        if x < w - 1: q.append((x + 1, y))
        if y > 0: q.append((x, y - 1))
        if y < h - 1: q.append((x, y + 1))
    # bord adouci : les pixels presque blancs touchant le transparent deviennent semi-transparents
    a = im.split()[3].filter(ImageFilter.MinFilter(3))
    im.putalpha(Image.composite(im.split()[3], a, a))
    done[name] = im
# un seul cadre commun (union des contours) : toutes les poses gardent la même taille et la même place
boxes = [im.getbbox() for im in done.values() if im.getbbox()]
box = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
for name, im in done.items():
    im = im.crop(box)
    H = 640
    im = im.resize((round(im.width * H / im.height), H), Image.LANCZOS)
    im.save(os.path.join(out, name.replace('.png', '.webp')), 'WEBP', quality=90, method=6)
    print(name, im.size)
`;
  const r = spawnSync('python', ['-c', py, SRC, OUT], { encoding: 'utf8' });
  console.log(r.stdout || '', r.stderr || '');
}

console.log(readdirSync(SRC).join(', '));
