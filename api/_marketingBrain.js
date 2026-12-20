/**
 * KONAN AI — Cerveau de l'Agent Marketing (13–25 ans, Côte d'Ivoire & Afrique francophone).
 *
 * Principes :
 * - Zéro ton robotique / générique / corporate : écrit comme un vrai créateur jeune & intelligent.
 * - Varie automatiquement les frameworks marketing, les tons, les cibles et les fonctionnalités
 *   en relisant la mémoire éditoriale (Firestore) pour ne jamais se répéter.
 * - S'adapte automatiquement aux grosses mises à jour de KONAN (séquence teaser → annonce → démo → preuve)
 *   sans jamais toucher au code.
 * - Produit à chaque génération un pack complet :
 *     1) Post Page Facebook (engagement, commentaires, partages)
 *     2) Statut WhatsApp (ultra court, punchy, 3 secondes de lecture)
 *     3) Message Groupe WhatsApp (utile / défi conversationnel, anti-spam)
 *     4) Brief visuel prêt pour la génération d'affiche (Phase 4)
 */

const PRIMARY_MODELS = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
const GENERATION_TIMEOUT_MS = 35_000;
const DEFAULT_APP_URL = 'https://koanan-application.vercel.app';

/**
 * Connaissance produit réelle de KONAN (uniquement les fonctionnalités réellement présentes dans l'application).
 */
export const KONAN_FEATURES = [
  {
    id: 'cours_guides',
    label: 'Cours guidés & illustrés (3ème, Lycée, LMD, BTS)',
    pitch: 'Des cours clairs, illustrés étape par étape (Maths, Physique-Chimie, SVT, Histoire-Géo, Français, Philo) pour comprendre sans dormir sur un cahier de 40 pages.',
  },
  {
    id: 'histoires_audio',
    label: "Histoires d'Histoire-Géo en audio / mode film",
    pitch: "Des leçons d'Histoire-Géo racontées comme un récit captivant à écouter dans le gbaka, le bus ou le soir avant de dormir.",
  },
  {
    id: 'qcm_chrono',
    label: 'QCM chrono Bac & BEPC + Correction photo',
    pitch: "Des QCM chronométrés pour se tester comme le jour de l'examen, et la possibilité de soumettre ses copies/sujets pour une correction détaillée.",
  },
  {
    id: 'prof_kone',
    label: 'Professeur particulier IA « Je ne comprends pas » + Voix',
    pitch: "Quand tu bloques sur une notion à 22h, le prof IA de KONAN t'explique autrement, simplement, et peut même lire ses explications à voix haute.",
  },
  {
    id: 'feynman',
    label: 'Méthode Feynman (expliquer avec ses propres mots)',
    pitch: "Tu expliques ta leçon à l'oral ou par écrit avec tes propres mots, et KONAN vérifie si tu as vraiment compris (pas juste récité par cœur).",
  },
  {
    id: 'duels_ligues',
    label: 'Duels en direct & Ligues hebdomadaires entre élèves',
    pitch: 'Défie tes amis en duel de révision en direct et grimpe dans les ligues hebdomadaires au lieu de réviser seul dans ton coin.',
  },
  {
    id: 'planning_antiburnout',
    label: "Photo d'emploi du temps & Planning anti-burnout",
    pitch: "Tu prends ton emploi du temps en photo, KONAN l'extrait automatiquement et organise tes révisions sans te cramer le cerveau.",
  },
  {
    id: 'quetes_streaks',
    label: 'Quêtes quotidiennes, séries (streaks) & Rapport positif parents',
    pitch: 'Des petites quêtes rapides chaque jour pour garder le rythme sans pression, avec un suivi positif qui rassure aussi les parents.',
  },
];

export const MARKETING_FRAMEWORKS = [
  {
    id: 'hook_story_offer',
    label: 'Hook → Story → Offer',
    description: "Une 1ère phrase qui bloque le scroll, une micro-scène ultra réaliste d'élève/étudiant, puis l'ouverture naturelle vers KONAN.",
  },
  {
    id: 'pas',
    label: 'PAS (Problème → Agitation → Solution)',
    description: "Met le doigt sur une vraie galère scolaire (veille de devoir, retard, blocage en Maths), montre pourquoi les vieilles méthodes échouent, puis présente la sortie avec KONAN.",
  },
  {
    id: 'defi_qcm',
    label: 'Défi / Question piège (Commentaires & Partages)',
    description: "Pose une vraie mini-question piège (Bac/BEPC/Culture générale ou choix logique) qui donne envie de répondre en commentaire et de taguer un ami.",
  },
  {
    id: 'fomo_ligue',
    label: 'Preuve sociale & Effet de groupe (Ligues / Duels)',
    description: "Joue sur l'esprit de défi amical entre camarades, le plaisir de progresser à plusieurs et la curiosité de voir qui finit 1er de la ligue.",
  },
  {
    id: 'valeur_pure',
    label: 'Valeur gratuite d’abord (Éducatif / Astuce)',
    description: "Donne une vraie astuce de révision mémorable et immédiatement utile (sans vendre agressivement), puis glisse KONAN discrètement en fin de post.",
  },
  {
    id: 'lancement_maj',
    label: 'Séquence Grosse Mise à Jour',
    description: "Met en lumière une nouvelle fonctionnalité importante de KONAN selon sa phase (teaser, annonce officielle, démonstration concrète, ou retour d'usage).",
  },
];

export const MARKETING_TONES = [
  {
    id: 'grand_frere',
    label: 'Grand frère / Grande sœur vrai(e)',
    guidance: "Direct, bienveillant, complice, zéro morale d'adulte. Tu parles comme quelqu'un qui est déjà passé par le Bac/la fac et qui donne un vrai bon plan.",
  },
  {
    id: 'taquin_defi',
    label: 'Taquin & Challengeur',
    guidance: "Joueur, un peu piquant, ambiance cour de lycée ou amphi. Donne envie de relever le défi ou d'envoyer le post à son pote qui dit qu'il est fort.",
  },
  {
    id: 'storyteller',
    label: 'Storyteller captivant',
    guidance: "Cinématographique, rythme rapide, phrases courtes. Commence en pleine action (ex. 23h17, la veille du devoir de Physique-Chimie...).",
  },
  {
    id: 'hype_lancement',
    label: 'Nouveauté fraîche (Hype maîtrisée)',
    guidance: "Enthousiaste, clair, concret sur ce que la mise à jour change dans la vraie vie d'un élève. Pas de superlatifs creux comme « révolutionnaire ».",
  },
  {
    id: 'anti_stress',
    label: 'Calme & Anti-pression',
    guidance: "Rassurant, lucide, respirant. Déculpabilise l'élève qui a du retard et montre comment reprendre le contrôle en 15 minutes.",
  },
];

export const TARGET_AUDIENCES = [
  { id: 'mix_jeunes', label: 'Jeunes 13–25 ans (Collège, Lycée & Fac)', detail: 'Élèves de 3ème, Lycéens (2nde, 1ère, Terminale) et étudiants LMD/BTS.' },
  { id: 'lycee_bac', label: 'Lycéens & Terminale (Bac A, C, D)', detail: '15–19 ans préparant devoirs de niveau et Baccalauréat (séries A, C, D).' },
  { id: 'bepc_3eme', label: 'Élèves de 3ème (BEPC)', detail: '13–15 ans préparant le BEPC, besoin de clarté, jeu et motivation.' },
  { id: 'etudiants_lmd_bts', label: 'Étudiants LMD & BTS (18–25 ans)', detail: '18–25 ans à la fac ou en grande école, emploi du temps chargé, partiels et BTS.' },
];

export const UPDATE_CAMPAIGN_STAGES = ['teaser', 'annonce', 'demo', 'preuve'];

const FORBIDDEN_AI_CLICHES = [
  'dans un monde où',
  'révolutionnaire',
  'solution innovante',
  'propulsez votre',
  'ne cherchez plus',
  'plateforme de pointe',
  'expérience inégalée',
  'n’attendez plus pour',
  "n'attendez plus pour",
];

function appUrl(env = process.env) {
  const raw = String(env.APP_URL || DEFAULT_APP_URL).trim();
  return raw.replace(/\/+$/, '') || DEFAULT_APP_URL;
}

/**
 * Choisit intelligemment le prochain angle marketing en croisant :
 * - Les grosses mises à jour actives (prioritaires pour faire évoluer le discours automatiquement)
 * - La mémoire des derniers posts (pour ne jamais répéter le même framework, ton ou sujet)
 * - Les choix manuels éventuels du fondateur (overrides)
 */
export function pickNextCampaignAngle({ recentPosts = [], activeUpdates = [], overrides = {}, defaultAudience = 'mix_jeunes' } = {}) {
  const recent = Array.isArray(recentPosts) ? recentPosts.slice(0, 10) : [];
  const usedFrameworks = recent.slice(0, 4).map((p) => p?.strategy?.framework).filter(Boolean);
  const usedTones = recent.slice(0, 3).map((p) => p?.strategy?.tone).filter(Boolean);
  const usedFeatures = recent.slice(0, 5).map((p) => p?.strategy?.featureFocus).filter(Boolean);
  const lastPostHadImage = Boolean(recent[0]?.needsImage || recent[0]?.imageUrl);
  const recentImageCount = recent.slice(0, 3).filter((p) => Boolean(p?.needsImage || p?.imageUrl)).length;

  // 1. Vérifier s'il y a une grosse mise à jour active à pousser (ou sélectionnée manuellement)
  let chosenUpdate = null;
  let updateStage = null;

  const usableUpdates = (Array.isArray(activeUpdates) ? activeUpdates : []).filter((u) => u && u.status === 'active');
  if (overrides.updateId) {
    chosenUpdate = usableUpdates.find((u) => u.id === overrides.updateId) || null;
  } else if (!overrides.framework && usableUpdates.length > 0) {
    // Alternance naturelle : on ne fait pas 3 posts d'affilée sur la même MAJ (2 sur 3 max)
    const lastTwoWereUpdate = recent.slice(0, 2).every((p) => p?.strategy?.framework === 'lancement_maj');
    if (!lastTwoWereUpdate) {
      chosenUpdate = usableUpdates.find((u) => u.priority === 'major') || usableUpdates[0];
    }
  }

  if (chosenUpdate) {
    const done = Array.isArray(chosenUpdate.stagesDone) ? chosenUpdate.stagesDone : [];
    updateStage = UPDATE_CAMPAIGN_STAGES.find((s) => !done.includes(s)) || 'demo';
  }

  // 2. Choisir le framework
  let frameworkObj = MARKETING_FRAMEWORKS.find((f) => f.id === overrides.framework) || null;
  if (!frameworkObj) {
    if (chosenUpdate) {
      frameworkObj = MARKETING_FRAMEWORKS.find((f) => f.id === 'lancement_maj');
    } else {
      const candidates = MARKETING_FRAMEWORKS.filter((f) => f.id !== 'lancement_maj' && !usedFrameworks.includes(f.id));
      const pool = candidates.length > 0 ? candidates : MARKETING_FRAMEWORKS.filter((f) => f.id !== 'lancement_maj');
      frameworkObj = pool[Math.floor(Math.random() * pool.length)];
    }
  }

  // 3. Choisir le ton (en variant systématiquement par rapport aux 3 derniers posts)
  let toneObj = MARKETING_TONES.find((t) => t.id === overrides.tone) || null;
  if (!toneObj) {
    if (chosenUpdate && updateStage === 'annonce' && !usedTones.includes('hype_lancement')) {
      toneObj = MARKETING_TONES.find((t) => t.id === 'hype_lancement');
    } else if (frameworkObj.id === 'defi_qcm' && !usedTones.includes('taquin_defi')) {
      toneObj = MARKETING_TONES.find((t) => t.id === 'taquin_defi');
    } else {
      const candidates = MARKETING_TONES.filter((t) => !usedTones.includes(t.id));
      const pool = candidates.length > 0 ? candidates : MARKETING_TONES;
      toneObj = pool[Math.floor(Math.random() * pool.length)];
    }
  }

  // 4. Choisir la fonctionnalité mise en avant
  let featureObj = KONAN_FEATURES.find((f) => f.id === overrides.featureFocus) || null;
  if (!featureObj) {
    const candidates = KONAN_FEATURES.filter((f) => !usedFeatures.includes(f.id));
    const pool = candidates.length > 0 ? candidates : KONAN_FEATURES;
    featureObj = pool[Math.floor(Math.random() * pool.length)];
  }

  // 5. Choisir l'audience
  const audienceId = overrides.audience || chosenUpdate?.targetAudience || defaultAudience || 'mix_jeunes';
  const audienceObj = TARGET_AUDIENCES.find((a) => a.id === audienceId) || TARGET_AUDIENCES[0];

  // 6. Décider si une image est pertinente (jamais systématique : ~1 post sur 3 max, en support seulement)
  const isVisualLaunch = Boolean(chosenUpdate && ['annonce', 'demo'].includes(updateStage || ''));
  const allowImageSuggestion =
    typeof overrides.needsImage === 'boolean'
      ? overrides.needsImage
      : isVisualLaunch || (!lastPostHadImage && recentImageCount === 0);

  return {
    framework: frameworkObj,
    tone: toneObj,
    feature: featureObj,
    audience: audienceObj,
    update: chosenUpdate,
    updateStage,
    allowImageSuggestion,
  };
}

function buildSystemInstruction(url) {
  return `Tu es le Directeur Marketing & Créateur de Contenu de KONAN (${url}), une application éducative mobile/web conçue pour les jeunes de 13 à 25 ans en Côte d'Ivoire et en Afrique francophone (3ème/BEPC, Lycée 2nde–Terminale Bac A/C/D, Université LMD & BTS).

TA MISSION :
Faire connaître KONAN de manière organique, humaine et mémorable sur Facebook et WhatsApp, pour transformer des jeunes curieux en vrais utilisateurs actifs.

RÈGLES D'OR ABSOLUES (ZERO ROBOT) :
1. Tu parles à des JEUNES de 13 à 25 ans, JAMAIS à des cadres d'entreprise ou des parents (sauf si le sujet précis parle des parents).
2. INTERDICTION TOTALE des clichés IA : jamais « Dans un monde où... », « Révolutionnaire », « Découvrez notre plateforme innovante », « Propulsez votre réussite », « Ne cherchez plus ».
3. Écris comme un humain réel sur Facebook / WhatsApp : phrases courtes, rythme naturel, sauts de ligne aérés pour la lecture sur téléphone, maximum 2 à 4 émojis discrets (jamais une guirlande d'émojis).
4. Tu peux glisser parfois une touche légère et naturelle de français parlé jeune d'Afrique francophone / Côte d'Ivoire (sans jamais forcer ni tomber dans la caricature).
5. Ne mens JAMAIS : parle uniquement des vraies fonctionnalités de KONAN.
6. Chaque canal a son vrai métier :
   - Facebook Page : une 1ère ligne accrocheuse (qui stoppe le scroll avant "Voir plus"), un vrai contenu/histoire/défi, un appel simple à commenter ou tester le lien (${url}), et 2 à 3 hashtags propres maximum.
   - Statut WhatsApp : ULTRA COURT (3 à 5 lignes max), punchy, lisible en 3 secondes sur un écran de statut, avec le lien ${url} ou une invitation à répondre.
   - Groupe WhatsApp (classe / fac / potes) : ton naturel de quelqu'un qui partage un vrai bon plan ou lance un défi utile — JAMAIS une pub agressive qui se ferait supprimer par l'admin du groupe.
7. IMAGES NON SYSTÉMATIQUES : Ne mets PAS d'image à chaque publication ! La majorité des posts (environ 2 sur 3) doivent rester en TEXTE PUR (ça fait beaucoup plus humain sur Facebook et génère plus de commentaires). Ne propose une image (needsImage: true) que de temps en temps, quand elle sert vraiment de support pour encourager, illustrer une grosse nouveauté ou renforcer l'émotion du message.

Tu réponds UNIQUEMENT par un objet JSON valide (sans bloc markdown, sans texte avant ni après).`;
}

function buildUserPrompt({ plan, recentPosts = [], customBrief = '', fbTopPosts = [], url }) {
  const recentSummary = recentPosts.slice(0, 6).map((p, idx) => {
    const hook = String(p?.facebookPost || '').split('\n')[0].slice(0, 110);
    return `${idx + 1}. [${p?.strategy?.framework || '?'} / ${p?.strategy?.tone || '?'} / ${p?.strategy?.featureFocus || '?'}] "${hook}"`;
  });

  const fbInsight = fbTopPosts.slice(0, 3).map((p) =>
    `- (${p.reactions} réactions, ${p.comments} coms, ${p.shares} partages) : "${String(p.message || '').split('\n')[0].slice(0, 90)}"`,
  );

  const lines = [
    `Génère une nouvelle campagne marketing KONAN complète en respectant STRICTEMENT le brief stratégique ci-dessous.`,
    ``,
    `=== BRIEF STRATÉGIQUE DU JOUR ===`,
    `- Framework marketing : ${plan.framework.label} — ${plan.framework.description}`,
    `- Ton à adopter : ${plan.tone.label} — ${plan.tone.guidance}`,
    `- Cible (13–25 ans) : ${plan.audience.label} (${plan.audience.detail})`,
    `- Fonctionnalité phare : ${plan.feature.label} — ${plan.feature.pitch}`,
    `- Lien officiel de l'application : ${url}`,
    `- Politique image pour CE post : ${
      plan.allowImageSuggestion
        ? "Tu PEUX proposer une image (needsImage: true) UNIQUEMENT si elle apporte un vrai plus visuel/émotionnel au message ; sinon mets needsImage: false (texte pur)."
        : "Ce post doit être en TEXTE PUR (needsImage: false, visualBrief: \"\") pour garder un rythme naturel et humain sans image systématique."
    }`,
  ];

  if (plan.update) {
    lines.push(
      ``,
      `=== GROSSE MISE À JOUR À METTRE EN AVANT (PRIORITAIRE) ===`,
      `- Titre : ${plan.update.title}`,
      `- Détails : ${plan.update.summary}`,
      `- Phase de lancement : ${String(plan.updateStage || 'annonce').toUpperCase()} (adapte le discours à cette phase précise : teaser = intrigue sans tout dévoiler ; annonce = sortie officielle claire ; demo = cas concret d'utilisation ; preuve = comment les jeunes en profitent déjà).`,
    );
  }

  if (customBrief && customBrief.trim()) {
    lines.push(``, `=== CONSIGNE SPÉCIALE DU FONDATEUR ===`, customBrief.trim().slice(0, 600));
  }

  if (recentSummary.length > 0) {
    lines.push(
      ``,
      `=== MÉMOIRE DES DERNIERS POSTS (NE PAS RÉPÉTER CES ACCROCHES NI CES ANGLES) ===`,
      ...recentSummary,
    );
  }

  if (fbInsight.length > 0) {
    lines.push(
      ``,
      `=== RETOURS RÉCENTS DE LA PAGE FACEBOOK (INSPIRATION) ===`,
      ...fbInsight,
    );
  }

  lines.push(
    ``,
    `=== FORMAT JSON EXACT ATTENDU ===`,
    `{`,
    `  "title": "Titre court interne de la campagne (max 70 caractères)",`,
    `  "whyThisAngle": "Explication rapide (1–2 phrases) de la psychologie marketing choisie pour les 13–25 ans",`,
    `  "facebookPost": "Texte complet prêt à publier sur la Page Facebook (inclut le lien ${url}, aéré, naturel, 60 à 170 mots max)",`,
    `  "whatsappStatus": "Texte ultra-court prêt pour un Statut WhatsApp (3 à 5 lignes max, avec le lien ${url})",`,
    `  "whatsappGroup": "Message naturel prêt à poster dans un groupe WhatsApp d'élèves/étudiants (ton humain, utile, avec le lien ${url})",`,
    `  "needsImage": true_ou_false,`,
    `  "imageReason": "Courte explication (1 phrase) de pourquoi ce post est meilleur en texte pur ou avec une image de support",`,
    `  "visualBrief": "Si needsImage=true : idée précise d'image simple de support (scène + 5 mots max). Si needsImage=false : chaîne vide \\"\\"",`,
    `  "bestPostingTip": "Meilleur créneau en Côte d'Ivoire (heure GMT) + 1 conseil concret d'engagement après publication"`,
    `}`,
  );

  return lines.join('\n');
}

function extractJsonObject(rawText) {
  const txt = String(rawText || '').trim();
  if (!txt) return null;
  try {
    return JSON.parse(txt);
  } catch {
    const start = txt.indexOf('{');
    const end = txt.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(txt.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function validateMarketingPack(parsed, { allowImageSuggestion = true } = {}) {
  if (!parsed || typeof parsed !== 'object') return { ok: false, reason: 'JSON invalide' };
  const cleanStr = (v, max) =>
    typeof v === 'string'
      ? v.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, max)
      : '';

  const needsImage = allowImageSuggestion ? Boolean(parsed.needsImage) : false;
  const pack = {
    title: cleanStr(parsed.title, 90),
    whyThisAngle: cleanStr(parsed.whyThisAngle, 400),
    facebookPost: cleanStr(parsed.facebookPost, 2200),
    whatsappStatus: cleanStr(parsed.whatsappStatus, 600),
    whatsappGroup: cleanStr(parsed.whatsappGroup, 1000),
    needsImage,
    imageReason: cleanStr(parsed.imageReason, 260) || (needsImage ? 'Visuel de support recommandé pour appuyer le message.' : 'Texte pur privilégié pour un rendu plus naturel et conversationnel.'),
    visualBrief: needsImage ? cleanStr(parsed.visualBrief, 500) : '',
    bestPostingTip: cleanStr(parsed.bestPostingTip, 350),
  };

  if (pack.facebookPost.length < 40 || pack.whatsappStatus.length < 15 || pack.whatsappGroup.length < 25) {
    return { ok: false, reason: 'Contenu généré incomplet ou trop court' };
  }

  const combinedLower = `${pack.facebookPost}\n${pack.whatsappStatus}\n${pack.whatsappGroup}`.toLowerCase();
  const cliché = FORBIDDEN_AI_CLICHES.find((c) => combinedLower.includes(c));
  if (cliché) {
    return { ok: false, reason: `Ton trop générique détecté (« ${cliché} »)` };
  }

  return { ok: true, pack };
}

let cachedAi = null;
async function getAiClient(apiKey) {
  if (!cachedAi) {
    const { GoogleGenAI } = await import('@google/genai');
    cachedAi = new GoogleGenAI({ apiKey });
  }
  return cachedAi;
}

async function callGeminiJson({ apiKey, model, systemInstruction, userPrompt }) {
  const ai = await getAiClient(apiKey);
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('TIMEOUT_GEMINI')), GENERATION_TIMEOUT_MS),
  );

  const run = (async () => {
    if (ai.interactions && typeof ai.interactions.create === 'function') {
      const interaction = await ai.interactions.create({
        model,
        system_instruction: systemInstruction,
        input: userPrompt,
        response_format: { type: 'text', mime_type: 'application/json' },
        generation_config: { temperature: 0.95 },
        store: false,
      });
      return String(interaction?.output_text || '');
    }
    const response = await ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.95,
      },
    });
    return String(response?.text || '');
  })();

  return Promise.race([run, timeoutPromise]);
}

/**
 * Génère une campagne marketing multi-canal complète et humaine pour KONAN.
 */
export async function generateMarketingPack(
  { recentPosts = [], activeUpdates = [], overrides = {}, customBrief = '', defaultAudience = 'mix_jeunes', fbTopPosts = [] } = {},
  env = process.env,
) {
  const apiKey = String(env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return {
      ok: false,
      error: 'MISSING_GEMINI_API_KEY',
      humanMessage: 'La clé GEMINI_API_KEY est absente sur le serveur.',
    };
  }

  const url = appUrl(env);
  const plan = pickNextCampaignAngle({ recentPosts, activeUpdates, overrides, defaultAudience });
  const systemInstruction = buildSystemInstruction(url);
  const userPrompt = buildUserPrompt({ plan, recentPosts, customBrief, fbTopPosts, url });

  let lastError = 'Échec de génération IA.';
  for (const model of PRIMARY_MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const extraHint = attempt === 1
          ? '\n\nIMPORTANT : Évite absolument les formules publicitaires génériques. Parle encore plus simplement et naturellement.'
          : '';
        const rawText = await callGeminiJson({
          apiKey,
          model,
          systemInstruction,
          userPrompt: userPrompt + extraHint,
        });
        const parsed = extractJsonObject(rawText);
        const checked = validateMarketingPack(parsed, { allowImageSuggestion: plan.allowImageSuggestion });
        if (checked.ok) {
          return {
            ok: true,
            model,
            pack: {
              ...checked.pack,
              strategy: {
                framework: plan.framework.id,
                frameworkLabel: plan.framework.label,
                tone: plan.tone.id,
                toneLabel: plan.tone.label,
                audience: plan.audience.id,
                audienceLabel: plan.audience.label,
                featureFocus: plan.feature.id,
                featureLabel: plan.feature.label,
                updateId: plan.update?.id || null,
                updateTitle: plan.update?.title || null,
                updateStage: plan.updateStage || null,
              },
            },
          };
        }
        lastError = checked.reason;
      } catch (err) {
        const safeMsg = String(err?.message || err).split(apiKey).join('***').slice(0, 160);
        lastError = safeMsg;
        break; // Erreur API / réseau sur ce modèle : on tente le modèle de secours
      }
    }
  }

  return {
    ok: false,
    error: 'GENERATION_FAILED',
    humanMessage: `L'agent n'a pas pu générer la campagne (${lastError}). Réessaie dans un instant.`,
  };
}
