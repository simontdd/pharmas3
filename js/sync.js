// PharmaS3 — Synchronisation Cloud automatique (Supabase) iPhone <-> iPad
window.PHARMA_SYNC = (function () {
  "use strict";

  const SUPABASE_URL = "https://qbflycihtdofbrbvjkgz.supabase.co";
  const SUPABASE_KEY = "sb_publishable_RHNBbSC1G_kL9WY1ZMnCTg_vThzEkad";

  let client = null;
  let currentUser = null;
  let pushTimer = null;
  let hooks = null; // { getLocalState, applyMergedState, onStatusChange }

  function initClient() {
    if (client) return client;
    if (window.supabase && typeof window.supabase.createClient === "function") {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return client;
  }

  function notify(state, detail) {
    if (hooks && typeof hooks.onStatusChange === "function") {
      hooks.onStatusChange(state, currentUser, detail || "");
    }
  }

  // Fusion intelligente local + cloud pour ne jamais perdre de progression entre iPhone et iPad
  function mergeStates(local, cloud) {
    if (!cloud) return local;

    // 1. Flashcards : garde le meilleur avancement par carte
    const fc = { ...(cloud.fc_progress || {}) };
    const statusRank = { new: 0, learning: 1, learned: 2 };
    Object.entries(local.fc_progress || {}).forEach(([id, loc]) => {
      const cld = fc[id];
      if (!cld) {
        fc[id] = loc;
      } else {
        const rLoc = statusRank[loc.status] || 0;
        const rCld = statusRank[cld.status] || 0;
        if (rLoc > rCld || (rLoc === rCld && (loc.streak || 0) > (cld.streak || 0))) {
          fc[id] = loc;
        }
      }
    });

    // 2. QCM : si validé sur un des deux appareils, reste validé
    const qcm = { ...(cloud.qcm_progress || {}) };
    Object.entries(local.qcm_progress || {}).forEach(([id, val]) => {
      if (qcm[id] !== true) qcm[id] = val;
    });

    // 3. Historique quotidien : max par jour
    const hist = { ...(cloud.daily_history || {}) };
    Object.entries(local.daily_history || {}).forEach(([day, cnt]) => {
      hist[day] = Math.max(Number(hist[day] || 0), Number(cnt || 0));
    });

    // 4. Doses : garde le compteur le plus avancé
    const lD = local.dose_stats || { ok: 0, total: 0 };
    const cD = cloud.dose_stats || { ok: 0, total: 0 };
    const dose_stats =
      (lD.total || 0) >= (cD.total || 0)
        ? { ok: lD.ok || 0, total: lD.total || 0 }
        : { ok: cD.ok || 0, total: cD.total || 0 };

    // 5. Date d'examen
    const exam_date = local.exam_date || cloud.exam_date || "";

    // 6. Check-list : union des cases cochées
    const exam_checklist = { ...(cloud.exam_checklist || {}) };
    Object.entries(local.exam_checklist || {}).forEach(([k, v]) => {
      if (v) exam_checklist[k] = true;
    });

    return {
      fc_progress: fc,
      qcm_progress: qcm,
      daily_history: hist,
      dose_stats,
      exam_date,
      exam_checklist
    };
  }

  async function pullAndMerge() {
    const sb = initClient();
    if (!sb || !currentUser || !hooks) return;
    notify("syncing", "Synchronisation…");
    try {
      const { data, error } = await sb
        .from("user_progress")
        .select("fc_progress, qcm_progress, daily_history, dose_stats, exam_date, exam_checklist")
        .eq("user_id", currentUser.id)
        .maybeSingle();

      if (error) throw error;

      const local = hooks.getLocalState();
      const merged = mergeStates(local, data);
      hooks.applyMergedState(merged);
      await pushNow(merged);
    } catch (err) {
      notify("offline", "Hors-ligne (sauvé en local)");
    }
  }

  async function pushNow(explicitState) {
    const sb = initClient();
    if (!sb || !currentUser || !hooks) return;
    const state = explicitState || hooks.getLocalState();
    notify("syncing", "Sauvegarde…");
    try {
      const { error } = await sb.from("user_progress").upsert(
        {
          user_id: currentUser.id,
          fc_progress: state.fc_progress,
          qcm_progress: state.qcm_progress,
          daily_history: state.daily_history,
          dose_stats: state.dose_stats,
          exam_date: state.exam_date,
          exam_checklist: state.exam_checklist
        },
        { onConflict: "user_id" }
      );
      if (error) throw error;
      notify("synced", "Synchronisé");
    } catch {
      notify("offline", "Hors-ligne (sauvé en local)");
    }
  }

  function schedulePush() {
    if (!currentUser) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushNow();
    }, 700);
  }

  async function signIn(email, password) {
    const sb = initClient();
    if (!sb) return { error: "Module Supabase indisponible (hors-ligne)." };
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    currentUser = data.user;
    await pullAndMerge();
    return { user: currentUser };
  }

  async function signUp(email, password) {
    const sb = initClient();
    if (!sb) return { error: "Module Supabase indisponible (hors-ligne)." };
    const { data, error } = await sb.auth.signUp({ email, password });
    if (error) return { error: error.message };
    if (data.session && data.user) {
      currentUser = data.user;
      await pullAndMerge();
      return { user: currentUser, needsConfirm: false };
    }
    return { user: data.user, needsConfirm: true };
  }

  async function signOut() {
    const sb = initClient();
    if (!sb) return;
    await sb.auth.signOut();
    currentUser = null;
    notify("signed_out", "");
  }

  async function start(appHooks) {
    hooks = appHooks;
    const sb = initClient();
    if (!sb) {
      notify("signed_out", "");
      return;
    }

    const { data } = await sb.auth.getSession();
    if (data && data.session && data.session.user) {
      currentUser = data.session.user;
      await pullAndMerge();
    } else {
      notify("signed_out", "");
    }

    sb.auth.onAuthStateChange((_event, session) => {
      const nextUser = session ? session.user : null;
      const changed = (nextUser ? nextUser.id : null) !== (currentUser ? currentUser.id : null);
      currentUser = nextUser;
      if (changed) {
        if (currentUser) pullAndMerge();
        else notify("signed_out", "");
      }
    });

    // Re-synchronise automatiquement quand on revient sur l'app (iPhone <-> iPad)
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && currentUser) {
        pullAndMerge();
      }
    });
    window.addEventListener("online", () => {
      if (currentUser) pullAndMerge();
    });
  }

  return {
    start,
    schedulePush,
    pushNow,
    pullAndMerge,
    signIn,
    signUp,
    signOut,
    getUser: () => currentUser
  };
})();
