import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Megaphone,
  MessageCircle,
  Plus,
  RefreshCw,
  Rocket,
  Save,
  Send,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Type,
  Users,
} from 'lucide-react';
import {
  archiveMarketingPost,
  createMarketingUpdate,
  editMarketingPost,
  fetchMarketingState,
  generateMarketingCampaign,
  publishPostToFacebook,
  removeMarketingUpdate,
  saveMarketingSettings,
  toggleMarketingUpdateStatus,
  verifyMetaPage,
  type MarketingCatalogItem,
  type MarketingConfig,
  type MarketingPost,
  type MarketingUpdate,
  type MetaConfigStatus,
  type MetaPageInfo,
} from '../../services/marketingApi';

interface MarketingPanelProps {
  adminPassword?: string;
}

const WEEKDAYS = [
  { id: 1, short: 'Lun' },
  { id: 2, short: 'Mar' },
  { id: 3, short: 'Mer' },
  { id: 4, short: 'Jeu' },
  { id: 5, short: 'Ven' },
  { id: 6, short: 'Sam' },
  { id: 0, short: 'Dim' },
];

const UPDATE_STAGES = [
  { id: 'teaser', label: 'Teaser' },
  { id: 'annonce', label: 'Annonce' },
  { id: 'demo', label: 'Démo' },
  { id: 'preuve', label: 'Preuve' },
];

function formatDateFr(iso?: string | null) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export const MarketingPanel: React.FC<MarketingPanelProps> = ({ adminPassword }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [metaStatus, setMetaStatus] = useState<MetaConfigStatus | null>(null);
  const [pageInfo, setPageInfo] = useState<MetaPageInfo | null>(null);
  const [verifyingMeta, setVerifyingMeta] = useState(false);

  const [config, setConfig] = useState<MarketingConfig>({
    autoPublishFacebook: false,
    postsPerWeek: 3,
    preferredDays: [1, 3, 5],
    preferredHourUtc: 18,
    defaultAudience: 'mix_jeunes',
    lastAutoRunAt: null,
    updatedAt: null,
  });
  const [savingConfig, setSavingConfig] = useState(false);
  const [showScheduleConfig, setShowScheduleConfig] = useState(false);

  const [updates, setUpdates] = useState<MarketingUpdate[]>([]);
  const [posts, setPosts] = useState<MarketingPost[]>([]);
  const [catalog, setCatalog] = useState<{
    features: MarketingCatalogItem[];
    frameworks: MarketingCatalogItem[];
    tones: MarketingCatalogItem[];
    audiences: MarketingCatalogItem[];
  }>({ features: [], frameworks: [], tones: [], audiences: [] });

  // Formulaire « Grosse mise à jour »
  const [showAddUpdate, setShowAddUpdate] = useState(false);
  const [updTitle, setUpdTitle] = useState('');
  const [updSummary, setUpdSummary] = useState('');
  const [updAudience, setUpdAudience] = useState('mix_jeunes');
  const [updPriority, setUpdPriority] = useState<'major' | 'minor'>('major');
  const [savingUpdate, setSavingUpdate] = useState(false);

  // Options de génération
  const [showGenOptions, setShowGenOptions] = useState(false);
  const [genAudience, setGenAudience] = useState('');
  const [genTone, setGenTone] = useState('');
  const [genFramework, setGenFramework] = useState('');
  const [genCustomBrief, setGenCustomBrief] = useState('');
  const [generating, setGenerating] = useState(false);

  // Filtre & édition des posts
  const [postFilter, setPostFilter] = useState<'draft' | 'published' | 'all'>('draft');
  const [editingText, setEditingText] = useState<Record<string, { facebookPost: string; imageUrl: string }>>({});
  const [activeChannelTab, setActiveChannelTab] = useState<Record<string, 'facebook' | 'wa_status' | 'wa_group'>>({});
  const [copiedKey, setCopiedKey] = useState<string>('');
  const [busyPostId, setBusyPostId] = useState<string>('');

  const showNotice = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 4500);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await fetchMarketingState(adminPassword);
    setLoading(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setMetaStatus(res.data.metaStatus);
    setConfig(res.data.config);
    setUpdates(res.data.updates || []);
    setPosts(res.data.posts || []);
    if (res.data.catalog) setCatalog(res.data.catalog);
  }, [adminPassword]);

  const handleVerifyMeta = useCallback(async (silent = false) => {
    setVerifyingMeta(true);
    if (!silent) setError(null);
    const res = await verifyMetaPage(adminPassword);
    setVerifyingMeta(false);
    if (!res.ok) {
      setPageInfo(null);
      if (!silent) setError(res.error);
      return;
    }
    if (res.data.page) {
      setPageInfo(res.data.page);
      if (!silent) showNotice(`Connecté à la Page Facebook « ${res.data.page.name} ».`);
    }
  }, [adminPassword, showNotice]);

  useEffect(() => {
    loadAll();
    handleVerifyMeta(true);
  }, [loadAll, handleVerifyMeta]);

  const handleToggleAutoMode = async () => {
    const nextValue = !config.autoPublishFacebook;
    if (
      nextValue &&
      !window.confirm(
        'Activer le Mode Pilote Automatique ? L’agent publiera automatiquement sur ta Page Facebook KONAN aux jours et heures configurés (jamais sur WhatsApp).',
      )
    ) {
      return;
    }
    setSavingConfig(true);
    const res = await saveMarketingSettings({ ...config, autoPublishFacebook: nextValue }, adminPassword);
    setSavingConfig(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setConfig(res.data.config);
    showNotice(
      nextValue
        ? 'Mode Pilote Automatique activé pour la Page Facebook.'
        : 'Mode Validation activé : rien ne part sur Facebook sans ton clic.',
    );
  };

  const handleSaveSchedule = async () => {
    setSavingConfig(true);
    setError(null);
    const res = await saveMarketingSettings(config, adminPassword);
    setSavingConfig(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setConfig(res.data.config);
    showNotice('Rythme et réglages de l’Agent Marketing enregistrés.');
  };

  const toggleDay = (dayId: number) => {
    setConfig((prev) => {
      const exists = prev.preferredDays.includes(dayId);
      const nextDays = exists
        ? prev.preferredDays.filter((d) => d !== dayId)
        : [...prev.preferredDays, dayId].sort();
      if (nextDays.length === 0) return prev;
      return { ...prev, preferredDays: nextDays.slice(0, 5), postsPerWeek: Math.min(5, Math.max(1, nextDays.length)) };
    });
  };

  const handleAddUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!updTitle.trim() || !updSummary.trim()) return;
    setSavingUpdate(true);
    setError(null);
    const res = await createMarketingUpdate(
      { title: updTitle.trim(), summary: updSummary.trim(), targetAudience: updAudience, priority: updPriority },
      adminPassword,
    );
    setSavingUpdate(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setUpdates((prev) => [res.data.update, ...prev]);
    setUpdTitle('');
    setUpdSummary('');
    setShowAddUpdate(false);
    showNotice('Mise à jour ajoutée ! L’agent va automatiquement adapter ses prochaines campagnes.');
  };

  const handleToggleUpdate = async (u: MarketingUpdate) => {
    const nextStatus = u.status === 'active' ? 'completed' : 'active';
    const res = await toggleMarketingUpdateStatus(u.id, nextStatus, adminPassword);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setUpdates((prev) => prev.map((item) => (item.id === u.id ? res.data.update : item)));
  };

  const handleDeleteUpdate = async (id: string) => {
    if (!window.confirm('Supprimer cette mise à jour du registre marketing ?')) return;
    const res = await removeMarketingUpdate(id, adminPassword);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setUpdates((prev) => prev.filter((item) => item.id !== id));
  };

  const handleGenerate = async () => {
    if (generating) return;
    setGenerating(true);
    setError(null);
    const res = await generateMarketingCampaign(
      {
        audience: genAudience || undefined,
        tone: genTone || undefined,
        framework: genFramework || undefined,
        customBrief: genCustomBrief.trim() || undefined,
      },
      adminPassword,
    );
    setGenerating(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setPosts((prev) => [res.data.post, ...prev]);
    setPostFilter('draft');
    setGenCustomBrief('');
    showNotice('Nouvelle campagne générée (Facebook + Statut WhatsApp + Groupe WhatsApp) !');
  };

  const getEditablePost = (post: MarketingPost) =>
    editingText[post.id] || { facebookPost: post.facebookPost, imageUrl: post.imageUrl || '' };

  const handleSaveDraftEdits = async (post: MarketingPost) => {
    const edited = getEditablePost(post);
    setBusyPostId(post.id);
    const res = await editMarketingPost(
      post.id,
      { facebookPost: edited.facebookPost, imageUrl: edited.imageUrl },
      adminPassword,
    );
    setBusyPostId('');
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setPosts((prev) => prev.map((p) => (p.id === post.id ? res.data.post : p)));
    showNotice('Modifications du brouillon enregistrées.');
  };

  const handlePublishFacebook = async (post: MarketingPost) => {
    const edited = getEditablePost(post);
    if (
      !window.confirm(
        `Publier maintenant ce post sur ta Page Facebook « ${pageInfo?.name || 'KONAN'} » ?`,
      )
    ) {
      return;
    }
    setBusyPostId(post.id);
    setError(null);
    const res = await publishPostToFacebook(
      post.id,
      { facebookPost: edited.facebookPost, imageUrl: edited.imageUrl },
      adminPassword,
    );
    setBusyPostId('');
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setPosts((prev) => prev.map((p) => (p.id === post.id ? res.data.post : p)));
    showNotice('Publié sur ta Page Facebook KONAN !');
    loadAll();
  };

  const handleArchivePost = async (post: MarketingPost) => {
    setBusyPostId(post.id);
    const res = await archiveMarketingPost(post.id, adminPassword);
    setBusyPostId('');
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setPosts((prev) => prev.map((p) => (p.id === post.id ? res.data.post : p)));
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? '' : curr)), 2200);
    } catch {
      setError('Impossible de copier automatiquement. Sélectionne le texte manuellement.');
    }
  };

  const filteredPosts = useMemo(() => {
    if (postFilter === 'draft') return posts.filter((p) => p.status === 'draft');
    if (postFilter === 'published') return posts.filter((p) => p.status === 'published');
    return posts.filter((p) => p.status !== 'archived');
  }, [posts, postFilter]);

  const draftCount = posts.filter((p) => p.status === 'draft').length;
  const publishedCount = posts.filter((p) => p.status === 'published').length;
  const activeUpdates = updates.filter((u) => u.status === 'active');

  return (
    <div className="space-y-6">
      {/* Toast de confirmation */}
      {toast && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs font-semibold flex items-center gap-2.5 shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Bannière d'erreur claire */}
      {error && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-rose-300 hover:text-white text-[11px] font-bold px-2 py-0.5 rounded-lg bg-rose-500/20 cursor-pointer"
          >
            Fermer
          </button>
        </div>
      )}

      {/* =====================================================================
          EN-TÊTE STUDIO MARKETING + STATUT PAGE FACEBOOK + INTERRUPTEUR AUTO
          ===================================================================== */}
      <section className="p-5 sm:p-6 rounded-3xl bg-[#0D1527] border border-slate-800/80 shadow-xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-sky-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/25 shrink-0">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white">Agent Marketing KONAN</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                  Cible 13–25 ans
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Stratégie humaine progressive pour Facebook &amp; WhatsApp, mémoire anti-répétition et adaptation automatique aux mises à jour.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => handleVerifyMeta(false)}
              disabled={verifyingMeta}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${verifyingMeta ? 'animate-spin text-sky-400' : ''}`} />
              <span>Vérifier Page Facebook</span>
            </button>

            <button
              onClick={() => setShowScheduleConfig((v) => !v)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <CalendarClock className="w-3.5 h-3.5 text-purple-400" />
              <span>Rythme ({config.postsPerWeek}/sem)</span>
            </button>
          </div>
        </div>

        {/* Cartes d'état rapide : Page Facebook + Mode Validation/Auto + Activité */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* Carte 1 : Connexion Meta */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Page Facebook (Meta API)</span>
              {pageInfo ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Connectée
                </span>
              ) : metaStatus?.configured ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  À vérifier
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  Non configurée
                </span>
              )}
            </div>
            {pageInfo ? (
              <div className="space-y-0.5">
                <a
                  href={pageInfo.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-white hover:text-sky-300 inline-flex items-center gap-1 truncate max-w-full"
                >
                  <span className="truncate">{pageInfo.name}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <p className="text-[11px] text-slate-400">
                  {pageInfo.followersCount !== null ? `${pageInfo.followersCount} abonné(s) · ` : ''}ID {metaStatus?.pageIdMasked || pageInfo.id}
                </p>
              </div>
            ) : (
              <p className="text-[11px] text-slate-400">
                {metaStatus?.issues?.[0] || 'Clique sur « Vérifier Page Facebook » pour tester la connexion.'}
              </p>
            )}
          </div>

          {/* Carte 2 : Interrupteur Mode Validation vs Pilote Automatique */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Publication Facebook</span>
              <p className="text-xs font-bold text-white">
                {config.autoPublishFacebook ? 'Pilote Automatique' : 'Mode Validation (recommandé)'}
              </p>
              <p className="text-[11px] text-slate-400">
                {config.autoPublishFacebook
                  ? `Publie seul ${config.postsPerWeek}x/sem à ${config.preferredHourUtc}h GMT.`
                  : 'Prépare tes brouillons, tu valides en 1 clic.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={config.autoPublishFacebook}
              aria-label="Basculer entre Mode Validation et Pilote Automatique Facebook"
              disabled={savingConfig}
              onClick={handleToggleAutoMode}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-50 ${
                config.autoPublishFacebook
                  ? 'bg-emerald-500 border-emerald-400'
                  : 'bg-slate-700 border-slate-600'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  config.autoPublishFacebook ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Carte 3 : Résumé Campagnes & Mises à jour */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Activité de l’Agent</span>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-bold">
                {draftCount} brouillon{draftCount > 1 ? 's' : ''}
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
                {publishedCount} publié{publishedCount > 1 ? 's' : ''}
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-500/30 text-[11px] font-bold">
                {activeUpdates.length} MAJ active{activeUpdates.length > 1 ? 's' : ''}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Dernier passage auto : {formatDateFr(config.lastAutoRunAt)}
            </p>
          </div>
        </div>

        {/* Panneau pliable : Réglage du rythme progressif */}
        {showScheduleConfig && (
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Réglages du rythme progressif (anti-spam)</h3>
              <button
                onClick={handleSaveSchedule}
                disabled={savingConfig}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {savingConfig ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Enregistrer</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-300">Jours de publication (max 5)</label>
                <div className="flex flex-wrap gap-1.5">
                  {WEEKDAYS.map((d) => {
                    const active = config.preferredDays.includes(d.id);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => toggleDay(d.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-purple-600 text-white border-purple-500'
                            : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
                        }`}
                      >
                        {d.short}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-300">Heure en Côte d’Ivoire (GMT)</label>
                <select
                  value={config.preferredHourUtc}
                  onChange={(e) => setConfig((prev) => ({ ...prev, preferredHourUtc: Number(e.target.value) }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {[8, 12, 16, 17, 18, 19, 20, 21].map((h) => (
                    <option key={h} value={h}>
                      {h}h00 GMT {h === 18 ? '(recommandé sortie des cours)' : h === 20 ? '(pic du soir)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-300">Cible par défaut</label>
                <select
                  value={config.defaultAudience}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, defaultAudience: e.target.value as MarketingConfig['defaultAudience'] }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {(catalog.audiences.length > 0
                    ? catalog.audiences
                    : [
                        { id: 'mix_jeunes', label: 'Jeunes 13–25 ans (Mix)' },
                        { id: 'lycee_bac', label: 'Lycéens & Terminale (Bac)' },
                        { id: 'bepc_3eme', label: 'Élèves de 3ème (BEPC)' },
                        { id: 'etudiants_lmd_bts', label: 'Étudiants LMD & BTS' },
                      ]
                  ).map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* =====================================================================
          SECTION 1 : REGISTRE DES GROSSES MISES À JOUR (ZERO CODE)
          ===================================================================== */}
      <section className="p-5 sm:p-6 rounded-3xl bg-[#0D1527] border border-slate-800/80 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
              <Rocket className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">Grosses mises à jour KONAN</h3>
              <p className="text-[11px] text-slate-400">
                Ajoute une nouveauté ici sans toucher au code : l’agent fait automatiquement évoluer son ton (Teaser → Annonce → Démo → Preuve).
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowAddUpdate((v) => !v)}
            className="px-3.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-200 border border-purple-500/40 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Ajouter une mise à jour</span>
          </button>
        </div>

        {showAddUpdate && (
          <form onSubmit={handleAddUpdate} className="p-4 rounded-2xl bg-slate-900/90 border border-purple-500/30 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Nom de la nouveauté</label>
                <input
                  type="text"
                  required
                  value={updTitle}
                  onChange={(e) => setUpdTitle(e.target.value)}
                  placeholder="Ex. Duels en direct entre camarades de classe"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Cible prioritaire</label>
                <select
                  value={updAudience}
                  onChange={(e) => setUpdAudience(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                >
                  {(catalog.audiences.length > 0
                    ? catalog.audiences
                    : [{ id: 'mix_jeunes', label: 'Jeunes 13–25 ans' }]
                  ).map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-300">Ce que ça change concrètement pour les jeunes (1 à 2 phrases)</label>
              <textarea
                rows={2}
                required
                value={updSummary}
                onChange={(e) => setUpdSummary(e.target.value)}
                placeholder="Ex. Tu peux maintenant défier ton pote en direct sur 5 questions chrono de Maths ou SVT et voir qui prend la tête de la ligue."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setUpdPriority('major')}
                  className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${
                    updPriority === 'major'
                      ? 'bg-purple-600 text-white border-purple-500'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  Grosse mise à jour
                </button>
                <button
                  type="button"
                  onClick={() => setUpdPriority('minor')}
                  className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${
                    updPriority === 'minor'
                      ? 'bg-sky-600 text-white border-sky-500'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  Amélioration
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddUpdate(false)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={savingUpdate}
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {savingUpdate && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Enregistrer la mise à jour</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {updates.length === 0 ? (
          <p className="text-xs text-slate-400 bg-slate-900/50 border border-slate-800/80 rounded-2xl p-3.5">
            Aucune grosse mise à jour enregistrée pour l’instant. L’agent met en valeur intelligemment toutes les fonctionnalités existantes de KONAN (cours guidés, histoires audio, QCM chrono, Prof IA vocal, Feynman, Duels &amp; Ligues, Planning anti-burnout).
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {updates.map((u) => (
              <div
                key={u.id}
                className={`p-3.5 rounded-2xl border space-y-2.5 ${
                  u.status === 'active'
                    ? 'bg-slate-900/80 border-purple-500/30'
                    : 'bg-slate-900/40 border-slate-800 opacity-70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{u.title}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          u.status === 'active'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {u.status === 'active' ? 'Campagne active' : 'Terminée'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{u.summary}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleToggleUpdate(u)}
                      title={u.status === 'active' ? 'Marquer comme terminée' : 'Réactiver'}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteUpdate(u.id)}
                      title="Supprimer"
                      className="p-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progression de la séquence marketing */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {UPDATE_STAGES.map((st) => {
                    const done = Array.isArray(u.stagesDone) && u.stagesDone.includes(st.id);
                    return (
                      <span
                        key={st.id}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          done
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-slate-950/70 text-slate-500 border-slate-800'
                        }`}
                      >
                        {done ? '✓ ' : ''}
                        {st.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* =====================================================================
          SECTION 2 : GÉNÉRATION DE CAMPAGNE + FILE DES POSTS
          ===================================================================== */}
      <section className="p-5 sm:p-6 rounded-3xl bg-[#0D1527] border border-slate-800/80 shadow-xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Atelier de Campagnes (Facebook &amp; WhatsApp)</span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Chaque génération varie le ton et la technique marketing automatiquement, sans jamais forcer d’image inutile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowGenOptions((v) => !v)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span>Orientations</span>
            </button>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {generating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Réflexion marketing en cours…</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Générer une campagne intelligente</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Options manuelles facultatives pour orienter l'agent */}
        {showGenOptions && (
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <p className="text-[11px] text-slate-400">
              Laisse sur « Automatique » pour laisser l’agent choisir tout seul selon sa mémoire anti-répétition.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={genAudience}
                onChange={(e) => setGenAudience(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              >
                <option value="">Cible : Automatique</option>
                {catalog.audiences.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>

              <select
                value={genTone}
                onChange={(e) => setGenTone(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              >
                <option value="">Ton : Automatique (varié)</option>
                {catalog.tones.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>

              <select
                value={genFramework}
                onChange={(e) => setGenFramework(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              >
                <option value="">Technique : Automatique</option>
                {catalog.frameworks.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              value={genCustomBrief}
              onChange={(e) => setGenCustomBrief(e.target.value)}
              placeholder="Consigne spéciale facultative (ex. « Parle des devoirs de niveau cette semaine »)"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500"
            />
          </div>
        )}

        {/* Onglets Brouillons / Publiés / Tous */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'draft' as const, label: `À valider (${draftCount})` },
              { id: 'published' as const, label: `Publiés (${publishedCount})` },
              { id: 'all' as const, label: `Tous (${posts.filter((p) => p.status !== 'archived').length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setPostFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  postFilter === tab.id ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={loadAll}
            disabled={loading}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
        </div>

        {/* Liste des campagnes */}
        {loading ? (
          <div className="py-12 text-center text-slate-400 text-xs space-y-2">
            <Loader2 className="w-6 h-6 animate-spin text-purple-400 mx-auto" />
            <p>Chargement de ton studio marketing…</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-10 px-4 text-center rounded-2xl bg-slate-900/50 border border-dashed border-slate-800 space-y-2">
            <Megaphone className="w-7 h-7 text-slate-600 mx-auto" />
            <p className="text-xs font-semibold text-slate-300">
              {postFilter === 'draft'
                ? 'Aucun brouillon en attente.'
                : postFilter === 'published'
                  ? 'Aucun post encore publié sur ta Page Facebook.'
                  : 'Aucune campagne générée pour le moment.'}
            </p>
            <p className="text-[11px] text-slate-500">
              Clique sur « Générer une campagne intelligente » ci-dessus pour créer ton prochain pack Facebook + WhatsApp.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => {
              const edited = getEditablePost(post);
              const tab = activeChannelTab[post.id] || 'facebook';
              const isBusy = busyPostId === post.id;
              const isPublished = post.status === 'published';

              return (
                <article
                  key={post.id}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4"
                >
                  {/* En-tête du post : titre + badges stratégiques + recommandation image */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-black text-white">{post.title || 'Campagne KONAN'}</h4>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                            isPublished
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                          }`}
                        >
                          {isPublished ? 'Publié sur Facebook' : 'Brouillon à valider'}
                        </span>
                        {post.needsImage ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30 inline-flex items-center gap-1">
                            <ImageIcon className="w-3 h-3" /> Image de support conseillée
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700 inline-flex items-center gap-1">
                            <Type className="w-3 h-3" /> Texte pur (naturel)
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-300">
                        {post.strategy?.frameworkLabel && (
                          <span className="px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                            {post.strategy.frameworkLabel}
                          </span>
                        )}
                        {post.strategy?.toneLabel && (
                          <span className="px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-300 border border-purple-500/25">
                            Ton : {post.strategy.toneLabel}
                          </span>
                        )}
                        {post.strategy?.audienceLabel && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                            {post.strategy.audienceLabel}
                          </span>
                        )}
                        {post.strategy?.updateTitle && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                            MAJ : {post.strategy.updateTitle} ({post.strategy.updateStage})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-400 shrink-0">
                      {isPublished ? `Publié le ${formatDateFr(post.publishedAt)}` : `Créé le ${formatDateFr(post.createdAt)}`}
                    </div>
                  </div>

                  {/* Explication psychologique rapide */}
                  {post.whyThisAngle && (
                    <p className="text-[11px] text-slate-400 bg-slate-950/60 border border-slate-800/80 rounded-xl px-3 py-2">
                      <span className="font-bold text-slate-300">Pourquoi cet angle : </span>
                      {post.whyThisAngle}
                    </p>
                  )}

                  {/* Sélecteur des 3 canaux */}
                  <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800 pb-2.5">
                    <button
                      onClick={() => setActiveChannelTab((prev) => ({ ...prev, [post.id]: 'facebook' }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                        tab === 'facebook' ? 'bg-blue-600/25 text-blue-200 border border-blue-500/40' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Megaphone className="w-3.5 h-3.5" />
                      <span>Page Facebook</span>
                    </button>
                    <button
                      onClick={() => setActiveChannelTab((prev) => ({ ...prev, [post.id]: 'wa_status' }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                        tab === 'wa_status' ? 'bg-emerald-600/25 text-emerald-200 border border-emerald-500/40' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Statut WhatsApp</span>
                    </button>
                    <button
                      onClick={() => setActiveChannelTab((prev) => ({ ...prev, [post.id]: 'wa_group' }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                        tab === 'wa_group' ? 'bg-teal-600/25 text-teal-200 border border-teal-500/40' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>Groupe WhatsApp</span>
                    </button>
                  </div>

                  {/* Contenu du canal sélectionné */}
                  {tab === 'facebook' && (
                    <div className="space-y-3">
                      <textarea
                        rows={7}
                        readOnly={isPublished}
                        value={edited.facebookPost}
                        onChange={(e) =>
                          setEditingText((prev) => ({
                            ...prev,
                            [post.id]: { ...edited, facebookPost: e.target.value },
                          }))
                        }
                        className="w-full p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs sm:text-sm text-slate-100 leading-relaxed focus:outline-none focus:ring-2 focus:ring-purple-500 read-only:opacity-85"
                      />

                      {/* Support visuel UNIQUEMENT si l'agent conseille une image (ou si lien déjà saisi) */}
                      {(post.needsImage || edited.imageUrl) && (
                        <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/25 space-y-2">
                          <div className="flex items-start gap-2 text-xs text-sky-200">
                            <ImageIcon className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-bold">Idée d’image de support (facultative) :</p>
                              <p className="text-[11px] text-sky-200/90 mt-0.5">{post.visualBrief || post.imageReason}</p>
                            </div>
                          </div>
                          {!isPublished && (
                            <input
                              type="url"
                              value={edited.imageUrl}
                              onChange={(e) =>
                                setEditingText((prev) => ({
                                  ...prev,
                                  [post.id]: { ...edited, imageUrl: e.target.value },
                                }))
                              }
                              placeholder="URL publique d’une image à joindre (optionnel — laisse vide pour publier en texte pur)"
                              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-[11px] text-white placeholder:text-slate-500"
                            />
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => copyText(`${post.id}-fb`, edited.facebookPost)}
                            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {copiedKey === `${post.id}-fb` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" /> Copié !
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copier
                              </>
                            )}
                          </button>

                          {!isPublished && (
                            <>
                              <button
                                onClick={() => handleSaveDraftEdits(post)}
                                disabled={isBusy}
                                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                              >
                                <Save className="w-3.5 h-3.5" /> Sauvegarder
                              </button>
                              <button
                                onClick={() => handleArchivePost(post)}
                                disabled={isBusy}
                                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-950/50 text-slate-400 hover:text-rose-300 border border-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                              >
                                <Archive className="w-3.5 h-3.5" /> Archiver
                              </button>
                            </>
                          )}
                        </div>

                        {isPublished ? (
                          post.metaPermalink && (
                            <a
                              href={post.metaPermalink}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold inline-flex items-center gap-1.5"
                            >
                              <span>Voir sur Facebook</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )
                        ) : (
                          <button
                            onClick={() => handlePublishFacebook(post)}
                            disabled={isBusy}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-600/25 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {isBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                            <span>Publier sur ta Page Facebook</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {tab === 'wa_status' && (
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/25 text-xs sm:text-sm text-slate-100 whitespace-pre-line leading-relaxed">
                        {post.whatsappStatus}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] text-slate-400">Format court optimisé pour Statut WhatsApp (lecture 3 sec).</p>
                        <button
                          onClick={() => copyText(`${post.id}-was`, post.whatsappStatus)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {copiedKey === `${post.id}-was` ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Copié pour WhatsApp !
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copier pour Statut WhatsApp
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {tab === 'wa_group' && (
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-teal-950/25 border border-teal-500/25 text-xs sm:text-sm text-slate-100 whitespace-pre-line leading-relaxed">
                        {post.whatsappGroup}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] text-slate-400">Ton naturel anti-spam pensé pour les groupes d’élèves &amp; étudiants.</p>
                        <button
                          onClick={() => copyText(`${post.id}-wag`, post.whatsappGroup)}
                          className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {copiedKey === `${post.id}-wag` ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Copié pour Groupe !
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copier pour Groupe WhatsApp
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Conseil créneau & engagement */}
                  {post.bestPostingTip && (
                    <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                      <span className="font-bold text-amber-300">Conseil diffusion : </span>
                      {post.bestPostingTip}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
