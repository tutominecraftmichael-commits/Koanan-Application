/**
 * Test automatisé de l'Agent Marketing KONAN (Phase 1).
 * Vérifie :
 * 1. La logique anti-répétition et la priorité des grosses mises à jour (pickNextCampaignAngle)
 * 2. Le filtre anti-clichés IA (validateMarketingPack)
 * 3. L'état de la connexion Meta Graph API (sans jamais afficher aucun secret)
 * 4. Une génération réelle avec Gemini (si --live est passé)
 */
import assert from 'node:assert/strict';
import { loadLocalEnvIfPresent } from '../api/_env.js';
import {
  generateMarketingPack,
  pickNextCampaignAngle,
  validateMarketingPack,
} from '../api/_marketingBrain.js';
import { getMetaConfigStatus, verifyMetaPageConnection } from '../api/_metaFacebook.js';
import { sanitizeMarketingConfig } from '../api/_marketingStore.js';

loadLocalEnvIfPresent();

console.log('1) Test logique anti-répétition & grosses mises à jour...');
const withUpdate = pickNextCampaignAngle({
  recentPosts: [
    { strategy: { framework: 'pas', tone: 'grand_frere', featureFocus: 'cours_guides' } },
  ],
  activeUpdates: [
    {
      id: 'upd-1',
      title: 'Duels en direct entre amis',
      summary: 'Les élèves peuvent maintenant se défier en direct sur un QCM chrono.',
      targetAudience: 'lycee_bac',
      priority: 'major',
      status: 'active',
      stagesDone: [],
    },
  ],
});
assert.equal(withUpdate.framework.id, 'lancement_maj', 'Doit prioriser la grosse mise à jour active');
assert.equal(withUpdate.updateStage, 'teaser', '1ère étape doit être teaser');
assert.equal(withUpdate.audience.id, 'lycee_bac', 'Doit reprendre la cible de la mise à jour');
assert.notEqual(withUpdate.tone.id, 'grand_frere', 'Doit varier le ton par rapport au dernier post');

const noRepeat = pickNextCampaignAngle({
  recentPosts: [
    { needsImage: true, strategy: { framework: 'pas', tone: 'grand_frere', featureFocus: 'cours_guides' } },
    { needsImage: false, strategy: { framework: 'defi_qcm', tone: 'taquin_defi', featureFocus: 'qcm_chrono' } },
    { needsImage: false, strategy: { framework: 'hook_story_offer', tone: 'storyteller', featureFocus: 'histoires_audio' } },
  ],
  activeUpdates: [],
});
assert.ok(!['pas', 'defi_qcm', 'hook_story_offer'].includes(noRepeat.framework.id), 'Doit éviter les 3 derniers frameworks');
assert.ok(!['grand_frere', 'taquin_defi', 'storyteller'].includes(noRepeat.tone.id), 'Doit éviter les 3 derniers tons');
assert.equal(noRepeat.allowImageSuggestion, false, 'Ne doit pas proposer une image 2 posts de suite');
console.log('   OK (anti-répétition, priorité mises à jour & images non systématiques validées)');

console.log('2) Test filtre anti-clichés IA...');
const badPack = validateMarketingPack({
  title: 'Test',
  whyThisAngle: 'Test',
  facebookPost: 'Dans un monde où tout évolue vite, découvrez notre solution innovante et révolutionnaire pour le Bac.',
  whatsappStatus: 'Viens tester KONAN maintenant !',
  whatsappGroup: 'Salut la team, découvrez cette plateforme.',
  visualBrief: 'Image simple',
  bestPostingTip: '18h GMT',
});
assert.equal(badPack.ok, false, 'Doit rejeter les clichés IA génériques');
console.log('   OK (rejet cliché :', badPack.reason + ')');

console.log('3) Test validation réglages marketing...');
const cfg = sanitizeMarketingConfig({ autoPublishFacebook: true, postsPerWeek: 99, preferredHourUtc: 19, preferredDays: [1, 3, 5] });
assert.equal(cfg.autoPublishFacebook, true);
assert.equal(cfg.postsPerWeek, 5, 'Doit plafonner à 5 posts/semaine anti-spam');
assert.equal(cfg.preferredHourUtc, 19);
console.log('   OK (plafonds anti-spam validés)');

console.log('4) Diagnostic Meta Graph API (sécurisé, aucun secret affiché)...');
const metaStatus = getMetaConfigStatus();
console.log('   Config locale Meta :', JSON.stringify(metaStatus));
if (metaStatus.configured) {
  const verify = await verifyMetaPageConnection();
  console.log('   Connexion Meta en direct :', verify.ok ? `OK (${verify.page.name})` : `ÉCHEC — ${verify.humanMessage}`);
}

if (process.argv.includes('--live')) {
  console.log('5) Test génération réelle Gemini (13–25 ans)...');
  const gen = await generateMarketingPack({
    recentPosts: [],
    activeUpdates: [],
    overrides: { audience: 'lycee_bac' },
  });
  assert.equal(gen.ok, true, gen.humanMessage || 'La génération Gemini doit réussir');
  console.log('   Modèle utilisé :', gen.model);
  console.log('   Stratégie :', JSON.stringify(gen.pack.strategy));
  console.log('\n--- APERÇU POST FACEBOOK ---\n' + gen.pack.facebookPost);
  console.log('\n--- APERÇU STATUT WHATSAPP ---\n' + gen.pack.whatsappStatus);
  console.log('\n--- APERÇU GROUPE WHATSAPP ---\n' + gen.pack.whatsappGroup);
  console.log('\n--- BRIEF VISUEL ---\n' + gen.pack.visualBrief);
}
