// PharmaS3 — Moteur d'application PWA (Liquid Glass, Difficulté, Suivi & Graphiques)
(function () {
  "use strict";

  const STORAGE_FC = "pharmas3_fc_v1";
  const STORAGE_QCM = "pharmas3_qcm_v1";
  const STORAGE_SESSION = "pharmas3_session_v1";
  const STORAGE_THEME = "pharmas3_theme_v1";
  const STORAGE_HISTORY = "pharmas3_history_v1";
  const STORAGE_DOSES = "pharmas3_doses_v1";
  const STORAGE_EXAM_DATE = "pharmas3_examdate_v1";
  const STORAGE_CHECKLIST = "pharmas3_checklist_v1";
  const THRESHOLD = 3;

  const CHAPTERS = [
    { id: "all", label: "Tous", short: "Tous" },
    { id: "asthme", label: "Asthme & BPCO", short: "Asthme" },
    { id: "hemostase", label: "Hémostase", short: "Hémostase" },
    { id: "hta", label: "HTA", short: "HTA" },
    { id: "antibiotiques", label: "Antibiotiques", short: "ATB" },
    { id: "psychotropes", label: "Psychotropes", short: "Psycho" },
    { id: "antidiabetiques", label: "Antidiabétiques", short: "Diabète" },
    { id: "transversal", label: "Never Events & S1", short: "S1 / Sécu" }
  ];

  const DIFF_META = {
    1: { label: "Facile", dot: "🟢", cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25" },
    2: { label: "Intermédiaire", dot: "🟡", cls: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25" },
    3: { label: "Difficile", dot: "🔴", cls: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25" }
  };

  const DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  let fcProgress = loadJSON(STORAGE_FC, {});
  let qcmProgress = loadJSON(STORAGE_QCM, {});
  let sessionCount = Number(loadJSON(STORAGE_SESSION, 0)) || 0;
  let dailyHistory = loadJSON(STORAGE_HISTORY, {});
  let doseStats = loadJSON(STORAGE_DOSES, { ok: 0, total: 0 });
  let examDate = loadJSON(STORAGE_EXAM_DATE, "");
  let examChecklist = loadJSON(STORAGE_CHECKLIST, {});

  let activeTab = "flashcards";
  let activeChapter = "all";
  let fcTagFilter = "all";
  let fcDiffFilter = 0;
  let currentCard = null;
  let cardRevealed = false;
  let recentIds = [];

  let qcmStrictMode = false;
  let qcmDiffFilter = 0;
  let qcmIndex = 0;
  let qcmSelected = new Set();
  let qcmSubmitted = false;

  let ficheQuery = "";
  let fichesExpandAll = false;

  let doseDiffFilter = 0;
  let currentDose = null;
  let doseAnswered = false;

  // --- Utilitaires ---
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMultiline(str) {
    return esc(str).replace(/\n/g, "<br>");
  }

  function getChapterMeta(id) {
    return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
  }

  function getCardState(id) {
    return fcProgress[id] || { status: "new", streak: 0 };
  }

  function getFlashcardLevel(c) {
    if (c.level) return c.level;
    if (c.tag === "DCI ↔ Classe" || c.tag === "Éducation") return 1;
    if (c.tag === "Mécanisme" || c.tag === "Effets indésirables") return 2;
    return 3; // Surveillance IDE, Antidote / Urgence
  }

  function getQcmLevel(q) {
    if (q.level) return q.level;
    if (q.options.length >= 5) return 3;
    if (q.source === "TD Stabilisation" || q.source === "Mini-cas clinique") return 2;
    return 1;
  }

  function diffBadge(level) {
    const m = DIFF_META[level] || DIFF_META[2];
    return `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${m.cls}">${m.dot} ${m.label}</span>`;
  }

  function todayKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() - offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function triggerSyncPush() {
    if (window.PHARMA_SYNC) window.PHARMA_SYNC.schedulePush();
  }

  function recordActivity() {
    sessionCount += 1;
    saveJSON(STORAGE_SESSION, sessionCount);
    const el = document.getElementById("session-count");
    if (el) el.textContent = String(sessionCount);

    const k = todayKey(0);
    dailyHistory[k] = (dailyHistory[k] || 0) + 1;
    saveJSON(STORAGE_HISTORY, dailyHistory);
    triggerSyncPush();
  }

  function computeDayStreak() {
    let streak = 0;
    let offset = dailyHistory[todayKey(0)] > 0 ? 0 : 1;
    while (dailyHistory[todayKey(offset)] > 0) {
      streak++;
      offset++;
    }
    return streak;
  }

  // --- Thème Clair / Sombre ---
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {}
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", isDark ? "#07090f" : "#eef2f8");
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
  }

  // --- Filtres de chapitres ---
  function renderChapterBar() {
    const bar = document.getElementById("chapter-bar");
    if (!bar) return;
    bar.innerHTML = CHAPTERS.map((ch) => {
      const active = ch.id === activeChapter;
      return `<button data-chapter="${ch.id}" class="chapter-pill shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
        active
          ? "bg-indigo-600 dark:bg-indigo-500 text-white shadow-md shadow-indigo-500/25"
          : "glass-inset text-slate-700 dark:text-slate-200 hover:scale-[1.02]"
      }">${esc(ch.label)}</button>`;
    }).join("");

    bar.querySelectorAll(".chapter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapter = btn.dataset.chapter;
        recentIds = [];
        qcmIndex = 0;
        qcmSelected.clear();
        qcmSubmitted = false;
        renderChapterBar();
        renderActiveTab();
      });
    });
  }

  // --- Navigation ---
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("hidden", p.id !== `tab-${tab}`);
    });
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      const isCurrent = btn.dataset.tab === tab;
      if (btn.classList.contains("nav-btn")) {
        btn.className = `nav-btn px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
          isCurrent
            ? "bg-indigo-600 dark:bg-indigo-500 text-white shadow-sm"
            : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
        }`;
      } else {
        btn.className = `mobile-nav-btn flex-1 flex flex-col items-center justify-center py-1.5 rounded-2xl gap-0.5 text-[10px] font-semibold transition-all ${
          isCurrent
            ? "bg-indigo-600/15 dark:bg-indigo-400/20 text-indigo-600 dark:text-indigo-300"
            : "text-slate-500 dark:text-slate-400"
        }`;
      }
    });
    const chapterWrap = document.getElementById("chapter-bar-wrap");
    if (chapterWrap) chapterWrap.classList.toggle("hidden", tab === "doses" || tab === "stats" || tab === "exam");
    renderActiveTab();
  }

  function renderActiveTab() {
    if (activeTab === "flashcards") renderFlashcardsView();
    else if (activeTab === "qcm") renderQcmView();
    else if (activeTab === "fiches") renderFichesView();
    else if (activeTab === "doses") renderDosesView();
    else if (activeTab === "exam") renderExamView();
    else if (activeTab === "stats") renderStatsView();
  }

  // =========================================================================
  // ONGLET 1 : FLASHCARDS
  // =========================================================================
  function getFilteredFlashcards() {
    return DATA.flashcards.filter((c) => {
      if (activeChapter !== "all" && c.chapter !== activeChapter) return false;
      if (fcTagFilter !== "all" && c.tag !== fcTagFilter) return false;
      if (fcDiffFilter > 0 && getFlashcardLevel(c) !== fcDiffFilter) return false;
      return true;
    });
  }

  function pickNextFlashcard() {
    const pool = getFilteredFlashcards();
    if (!pool.length) return null;
    const candidates = pool.filter((c) => !recentIds.includes(c.id));
    const usable = candidates.length ? candidates : pool;

    const buckets = { new: [], learning: [], learned: [] };
    usable.forEach((c) => buckets[getCardState(c.id).status].push(c));

    const weights = [
      { key: "new", w: buckets.new.length ? 0.35 : 0 },
      { key: "learning", w: buckets.learning.length ? 0.45 : 0 },
      { key: "learned", w: buckets.learned.length ? 0.2 : 0 }
    ];
    const totalW = weights.reduce((acc, x) => acc + x.w, 0);
    let r = Math.random() * totalW;
    let chosenBucket = buckets.new.length ? buckets.new : usable;
    for (const item of weights) {
      if (item.w === 0) continue;
      if (r <= item.w) {
        chosenBucket = buckets[item.key];
        break;
      }
      r -= item.w;
    }
    const card = chosenBucket[Math.floor(Math.random() * chosenBucket.length)];
    recentIds.push(card.id);
    if (recentIds.length > Math.min(3, Math.max(1, pool.length - 1))) recentIds.shift();
    return card;
  }

  function updateFlashcardStats() {
    const pool = getFilteredFlashcards();
    let nNew = 0, nLearn = 0, nDone = 0;
    pool.forEach((c) => {
      const st = getCardState(c.id).status;
      if (st === "new") nNew++;
      else if (st === "learning") nLearn++;
      else nDone++;
    });
    document.getElementById("stat-new").textContent = nNew;
    document.getElementById("stat-learning").textContent = nLearn;
    document.getElementById("stat-learned").textContent = nDone;
  }

  function renderFlashcardsView() {
    updateFlashcardStats();
    const pool = getFilteredFlashcards();
    if (!currentCard || !pool.some((c) => c.id === currentCard.id)) {
      currentCard = pickNextFlashcard();
      cardRevealed = false;
    }

    const container = document.getElementById("fc-card-container");
    if (!currentCard) {
      container.innerHTML = `<div class="glass-card rounded-3xl p-8 text-center text-slate-500 dark:text-slate-400">Aucune flashcard pour ce filtre.</div>`;
      return;
    }

    const st = getCardState(currentCard.id);
    const ch = getChapterMeta(currentCard.chapter);
    const lvl = getFlashcardLevel(currentCard);
    const statusBadge =
      st.status === "learned"
        ? `<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">Appris · ${st.streak}/${THRESHOLD}</span>`
        : st.status === "learning"
        ? `<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">En cours · ${st.streak}/${THRESHOLD}</span>`
        : `<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">Nouveau</span>`;

    const detailsHtml = (currentCard.details || [])
      .map(
        (d) => `
      <details class="group glass-inset rounded-2xl overflow-hidden">
        <summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none text-sm font-semibold text-slate-800 dark:text-slate-100">
          <span>${esc(d.title)}</span>
          <svg class="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </summary>
        <div class="px-4 pb-3.5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-900/5 dark:border-white/5">${formatMultiline(d.body)}</div>
      </details>`
      )
      .join("");

    container.innerHTML = `
      <div class="glass-card rounded-3xl p-5 sm:p-7 animate-card-in space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">${esc(ch.short)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-medium glass-inset text-slate-600 dark:text-slate-300">${esc(currentCard.tag)}</span>
            ${diffBadge(lvl)}
          </div>
          ${statusBadge}
        </div>

        <div class="space-y-2 py-2">
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">${esc(currentCard.front)}</h2>
          ${currentCard.frontSub ? `<p class="text-sm text-slate-500 dark:text-slate-400">${esc(currentCard.frontSub)}</p>` : ""}
        </div>

        ${
          !cardRevealed
            ? `<button id="fc-reveal-btn" class="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 active:scale-[0.99] text-white font-semibold text-base shadow-lg shadow-indigo-500/25 transition-all">
                 Voir la réponse & le mécanisme
               </button>`
            : `<div class="space-y-4 pt-4 border-t border-slate-900/10 dark:border-white/10 animate-fade-in">
                 <div class="bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-4">
                   <p class="text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-bold mb-1">Réponse essentielle</p>
                   <p class="text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed font-medium">${formatMultiline(currentCard.answer)}</p>
                 </div>

                 <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                   <div class="glass-inset rounded-2xl p-3.5">
                     <p class="text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400 font-bold mb-1">Principes actifs (DCI)</p>
                     <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">${esc(currentCard.dci)}</p>
                   </div>
                   <div class="glass-inset rounded-2xl p-3.5">
                     <p class="text-[11px] uppercase tracking-wider text-violet-600 dark:text-violet-400 font-bold mb-1">Classe thérapeutique</p>
                     <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">${esc(currentCard.classe)}</p>
                   </div>
                 </div>

                 ${detailsHtml ? `<div class="space-y-2">${detailsHtml}</div>` : ""}

                 <div class="grid grid-cols-2 gap-3 pt-2">
                   <button id="fc-wrong-btn" class="py-3.5 px-4 rounded-2xl bg-rose-500/12 hover:bg-rose-500/20 active:scale-[0.98] border border-rose-500/30 text-rose-600 dark:text-rose-300 font-semibold text-sm sm:text-base transition-all">
                     À revoir
                   </button>
                   <button id="fc-right-btn" class="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 active:scale-[0.98] text-white dark:text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/20 transition-all">
                     Je maîtrise
                   </button>
                 </div>
               </div>`
        }
      </div>
    `;

    const revealBtn = document.getElementById("fc-reveal-btn");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        cardRevealed = true;
        renderFlashcardsView();
      });
    }
    const rightBtn = document.getElementById("fc-right-btn");
    const wrongBtn = document.getElementById("fc-wrong-btn");
    if (rightBtn) rightBtn.addEventListener("click", () => gradeFlashcard(true));
    if (wrongBtn) wrongBtn.addEventListener("click", () => gradeFlashcard(false));
  }

  function gradeFlashcard(isRight) {
    if (!currentCard) return;
    const prev = getCardState(currentCard.id);
    let next = { ...prev };
    if (isRight) {
      next.streak = prev.streak + 1;
      next.status = next.streak >= THRESHOLD ? "learned" : "learning";
    } else {
      next.status = "learning";
      next.streak = prev.status === "learned" ? 1 : Math.max(0, prev.streak - 1);
    }
    fcProgress[currentCard.id] = next;
    saveJSON(STORAGE_FC, fcProgress);
    recordActivity();
    currentCard = pickNextFlashcard();
    cardRevealed = false;
    renderFlashcardsView();
  }

  // =========================================================================
  // ONGLET 2 : QCM CONDITIONS EXAM (Triés par difficulté croissante)
  // =========================================================================
  function getFilteredQcms() {
    return DATA.qcms
      .filter((q) => {
        if (activeChapter !== "all" && q.chapter !== activeChapter) return false;
        if (qcmDiffFilter > 0 && getQcmLevel(q) !== qcmDiffFilter) return false;
        return true;
      })
      .sort((a, b) => getQcmLevel(a) - getQcmLevel(b));
  }

  function renderQcmView() {
    const list = getFilteredQcms();
    const container = document.getElementById("qcm-container");
    const counterEl = document.getElementById("qcm-progress-text");

    if (!list.length) {
      container.innerHTML = `<div class="glass-card rounded-3xl p-8 text-center text-slate-500 dark:text-slate-400">Aucun QCM pour ce filtre.</div>`;
      if (counterEl) counterEl.textContent = "0 / 0";
      return;
    }

    if (qcmIndex >= list.length) qcmIndex = 0;
    const q = list[qcmIndex];
    const ch = getChapterMeta(q.chapter);
    const lvl = getQcmLevel(q);
    const correctLetters = q.options.filter((o) => o.correct).map((o) => o.letter);
    const passedCount = list.filter((item) => qcmProgress[item.id] === true).length;

    if (counterEl) {
      counterEl.textContent = `Q${qcmIndex + 1}/${list.length} · Validés ${passedCount}/${list.length}`;
    }

    const isAllCorrect =
      qcmSubmitted &&
      correctLetters.length === qcmSelected.size &&
      correctLetters.every((l) => qcmSelected.has(l));

    const optionsHtml = q.options
      .map((opt) => {
        const checked = qcmSelected.has(opt.letter);
        let style = "glass-inset text-slate-800 dark:text-slate-100 hover:scale-[1.005]";
        let badge = `<span class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
          checked
            ? "bg-indigo-600 dark:bg-indigo-500 text-white"
            : "bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-200"
        }">${opt.letter}</span>`;

        if (checked && !qcmSubmitted) {
          style = "bg-indigo-500/15 border border-indigo-500/60 text-slate-900 dark:text-white";
        } else if (qcmSubmitted) {
          if (opt.correct && checked) {
            style = "bg-emerald-500/15 border border-emerald-500/50 text-emerald-950 dark:text-emerald-100";
            badge = `<span class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 bg-emerald-500 text-white">✓</span>`;
          } else if (opt.correct && !checked) {
            style = "bg-amber-500/15 border border-amber-500/50 text-amber-950 dark:text-amber-100";
            badge = `<span class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 bg-amber-400 text-slate-950">!</span>`;
          } else if (!opt.correct && checked) {
            style = "bg-rose-500/15 border border-rose-500/50 text-rose-950 dark:text-rose-100";
            badge = `<span class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 bg-rose-500 text-white">✕</span>`;
          } else {
            style = "glass-inset opacity-65 text-slate-600 dark:text-slate-400";
          }
        }

        return `
          <button data-letter="${opt.letter}" ${qcmSubmitted ? "disabled" : ""} class="qcm-opt w-full text-left p-3.5 sm:p-4 rounded-2xl transition-all flex items-start gap-3 ${style}">
            ${badge}
            <div class="flex-1 space-y-1.5">
              <p class="text-sm sm:text-base leading-snug font-medium">${esc(opt.text)}</p>
              ${
                qcmSubmitted
                  ? `<p class="text-xs sm:text-sm leading-relaxed ${
                      opt.correct ? "text-emerald-700 dark:text-emerald-300" : "text-slate-600 dark:text-slate-400"
                    }">${esc(opt.explain)}</p>`
                  : ""
              }
            </div>
          </button>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="glass-card rounded-3xl p-5 sm:p-7 space-y-5 animate-card-in">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">${esc(ch.short)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-medium glass-inset text-slate-600 dark:text-slate-300">${esc(q.source)}</span>
            ${diffBadge(lvl)}
          </div>
          ${
            !qcmStrictMode
              ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/25">${correctLetters.length} bonne${correctLetters.length > 1 ? "s" : ""} réponse${correctLetters.length > 1 ? "s" : ""}</span>`
              : `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/25">Mode strict</span>`
          }
        </div>

        ${
          q.context
            ? `<div class="glass-inset border-l-4 border-l-indigo-500 rounded-r-2xl px-4 py-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${esc(q.context)}</div>`
            : ""
        }

        <h2 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">${esc(q.question)}</h2>

        <div class="space-y-2.5">${optionsHtml}</div>

        ${
          !qcmSubmitted
            ? `<button id="qcm-submit-btn" class="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 disabled:opacity-40 text-white font-semibold text-base shadow-lg shadow-indigo-500/25 transition-all" ${
                qcmSelected.size === 0 ? "disabled" : ""
              }>
                 Valider ma réponse (règle tout ou rien)
               </button>`
            : `<div class="space-y-3 pt-2 animate-fade-in">
                 <div class="p-4 rounded-2xl border ${
                   isAllCorrect
                     ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200"
                     : "bg-rose-500/15 border-rose-500/40 text-rose-800 dark:text-rose-200"
                 }">
                   <p class="font-bold text-sm sm:text-base">${
                     isAllCorrect
                       ? "✓ 1 / 1 point — Parfait ! Toutes les bonnes propositions cochées."
                       : `✕ 0 / 1 point (tout ou rien) — Réponses attendues : ${correctLetters.join(", ")}`
                   }</p>
                 </div>

                 <details open class="group glass-inset rounded-2xl overflow-hidden">
                   <summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none text-sm font-semibold text-sky-700 dark:text-sky-300">
                     <span>⚙️ Comment agissent ces médicaments ?</span>
                     <svg class="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                   </summary>
                   <div class="px-4 pb-3.5 pt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-900/5 dark:border-white/5">${formatMultiline(q.mechanism)}</div>
                 </details>

                 <div class="bg-amber-500/12 border border-amber-500/30 rounded-2xl px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                   <strong class="text-amber-700 dark:text-amber-300">🎯 Réflexe examen :</strong> ${esc(q.keyTakeaway)}
                 </div>

                 <div class="flex gap-3 pt-1">
                   <button id="qcm-prev-btn" class="px-4 py-3.5 rounded-2xl glass-inset text-slate-700 dark:text-slate-200 font-semibold text-sm">← Préc.</button>
                   <button id="qcm-next-btn" class="flex-1 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white font-semibold text-base shadow-lg shadow-indigo-500/20">Question suivante →</button>
                 </div>
               </div>`
        }
      </div>
    `;

    container.querySelectorAll(".qcm-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (qcmSubmitted) return;
        const l = btn.dataset.letter;
        if (qcmSelected.has(l)) qcmSelected.delete(l);
        else qcmSelected.add(l);
        renderQcmView();
      });
    });

    const submitBtn = document.getElementById("qcm-submit-btn");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        qcmSubmitted = true;
        const ok =
          correctLetters.length === qcmSelected.size &&
          correctLetters.every((l) => qcmSelected.has(l));
        qcmProgress[q.id] = ok;
        saveJSON(STORAGE_QCM, qcmProgress);
        recordActivity();
        renderQcmView();
      });
    }

    const nextBtn = document.getElementById("qcm-next-btn");
    const prevBtn = document.getElementById("qcm-prev-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        qcmIndex = (qcmIndex + 1) % list.length;
        qcmSelected.clear();
        qcmSubmitted = false;
        renderQcmView();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        qcmIndex = (qcmIndex - 1 + list.length) % list.length;
        qcmSelected.clear();
        qcmSubmitted = false;
        renderQcmView();
      });
    }
  }

  // =========================================================================
  // ONGLET 3 : FICHES RÉFLEXES IDE
  // =========================================================================
  function renderFichesView() {
    const container = document.getElementById("fiches-container");
    const q = ficheQuery.trim().toLowerCase();

    const filtered = DATA.fiches.filter((f) => {
      if (activeChapter !== "all" && f.chapter !== activeChapter) return false;
      if (!q) return true;
      const hay = [
        f.classe,
        f.badge,
        f.summary,
        ...f.drugs.map((d) => `${d.dci} ${d.brands} ${d.note}`),
        ...f.sections.map((s) => `${s.title} ${s.content}`)
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="glass-card rounded-3xl p-8 text-center text-slate-500 dark:text-slate-400">Aucune fiche ne correspond à « ${esc(ficheQuery)} ».</div>`;
      return;
    }

    const openAttr = fichesExpandAll || Boolean(q) ? "open" : "";

    container.innerHTML = filtered
      .map((f) => {
        const ch = getChapterMeta(f.chapter);
        const drugsRows = f.drugs
          .map(
            (d) => `
          <div class="py-2.5 border-b border-slate-900/5 dark:border-white/5 last:border-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <div>
              <span class="font-semibold text-slate-900 dark:text-white text-sm">${esc(d.dci)}</span>
              <span class="text-sky-600 dark:text-sky-400 text-xs sm:text-sm ml-1.5 font-medium">${esc(d.brands)}</span>
            </div>
            <span class="text-xs text-slate-500 dark:text-slate-400 sm:text-right">${esc(d.note)}</span>
          </div>`
          )
          .join("");

        const sectionsHtml = f.sections
          .map(
            (s) => `
          <details ${openAttr} class="group glass-inset rounded-2xl overflow-hidden">
            <summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none text-sm font-semibold text-slate-800 dark:text-slate-100">
              <span>${s.icon} ${esc(s.title)}</span>
              <svg class="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </summary>
            <div class="px-4 pb-3.5 pt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-900/5 dark:border-white/5">${formatMultiline(s.content)}</div>
          </details>`
          )
          .join("");

        return `
          <article class="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">${esc(ch.short)}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-medium glass-inset text-slate-600 dark:text-slate-300">${esc(f.badge)}</span>
              </div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">${esc(f.classe)}</h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${esc(f.summary)}</p>
            </div>

            <details ${openAttr} class="group glass-inset rounded-2xl overflow-hidden border border-sky-500/25">
              <summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none text-sm font-semibold text-sky-700 dark:text-sky-300">
                <span>💊 Principes actifs (DCI) & Spécialités (${f.drugs.length})</span>
                <svg class="w-4 h-4 transition-transform group-open:rotate-180 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </summary>
              <div class="px-4 pb-2 border-t border-slate-900/5 dark:border-white/5">${drugsRows}</div>
            </details>

            <div class="space-y-2">${sectionsHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================================
  // ONGLET 4 : CALCULS DE DOSES (Avec niveaux de difficulté)
  // =========================================================================
  function updateDoseDiffPills() {
    document.querySelectorAll(".dose-diff-btn").forEach((btn) => {
      const lvl = Number(btn.dataset.doseLevel);
      const active = lvl === doseDiffFilter;
      btn.className = `dose-diff-btn px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
        active
          ? "bg-indigo-600 dark:bg-indigo-500 text-white shadow-sm"
          : "glass-inset text-slate-600 dark:text-slate-300"
      }`;
    });
  }

  function renderDosesView() {
    updateDoseDiffPills();
    if (!currentDose && window.PHARMA_DOSES) {
      currentDose = window.PHARMA_DOSES.generate(doseDiffFilter);
      doseAnswered = false;
    }
    const container = document.getElementById("doses-container");
    if (!currentDose) return;

    container.innerHTML = `
      <div class="glass-card rounded-3xl p-5 sm:p-7 space-y-5 animate-card-in">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">${esc(currentDose.category)}</span>
            ${diffBadge(currentDose.level || 2)}
          </div>
          <span class="text-xs text-slate-500 dark:text-slate-400">Réussite : <strong class="text-slate-900 dark:text-white">${doseStats.ok} / ${doseStats.total}</strong></span>
        </div>

        <div class="space-y-2">
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">${esc(currentDose.title)}</h2>
          <p class="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed glass-inset rounded-2xl p-4">${currentDose.statement}</p>
        </div>

        <div class="space-y-3">
          <label for="dose-input" class="block text-sm font-semibold text-indigo-700 dark:text-indigo-300">${esc(currentDose.question)}</label>
          <div class="flex items-center gap-2.5">
            <input id="dose-input" type="text" inputmode="decimal" placeholder="Ta réponse..." class="flex-1 glass-inset rounded-2xl px-4 py-3.5 text-lg font-bold text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-500/40" />
            <span class="px-4 py-3.5 rounded-2xl glass-inset text-slate-700 dark:text-slate-200 font-semibold text-sm shrink-0">${esc(currentDose.unit)}</span>
          </div>
          <div class="flex gap-2.5">
            <button id="dose-check-btn" class="flex-1 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 disabled:opacity-45 text-white font-semibold text-base shadow-lg shadow-indigo-500/20 transition-all">Vérifier</button>
            <button id="dose-new-btn" class="px-4 py-3.5 rounded-2xl glass-inset text-slate-700 dark:text-slate-200 font-semibold text-sm">Nouvel exo ↻</button>
          </div>
        </div>

        <div id="dose-feedback" class="hidden space-y-3 pt-2 animate-fade-in"></div>
      </div>
    `;

    const input = document.getElementById("dose-input");
    const checkBtn = document.getElementById("dose-check-btn");
    const newBtn = document.getElementById("dose-new-btn");
    const fb = document.getElementById("dose-feedback");

    function checkDose() {
      if (doseAnswered) return;
      const val = parseFloat(String(input.value).replace(",", "."));
      if (Number.isNaN(val)) {
        input.focus();
        return;
      }
      doseAnswered = true;
      checkBtn.disabled = true;
      input.disabled = true;

      const ok = Math.abs(val - currentDose.answer) <= currentDose.tolerance;
      doseStats.total += 1;
      if (ok) doseStats.ok += 1;
      saveJSON(STORAGE_DOSES, doseStats);
      recordActivity();

      fb.classList.remove("hidden");
      fb.innerHTML = `
        <div class="p-4 rounded-2xl border ${
          ok
            ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200"
            : "bg-rose-500/15 border-rose-500/40 text-rose-800 dark:text-rose-200"
        }">
          <p class="font-bold text-sm sm:text-base">${
            ok
              ? `✓ Exact ! Réponse : ${currentDose.answer} ${esc(currentDose.unit)}`
              : `✕ Réponse attendue : ${currentDose.answer} ${esc(currentDose.unit)} (tu as mis ${val})`
          }</p>
        </div>

        <details open class="group glass-inset rounded-2xl overflow-hidden">
          <summary class="flex items-center justify-between px-4 py-3 cursor-pointer text-sm font-semibold text-sky-700 dark:text-sky-300">
            <span>🧮 Correction étape par étape</span>
            <svg class="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="px-4 pb-3.5 pt-1 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 border-t border-slate-900/5 dark:border-white/5">
            ${currentDose.steps.map((s) => `<p>${s}</p>`).join("")}
          </div>
        </details>

        <div class="bg-amber-500/12 border border-amber-500/30 rounded-2xl px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
          <strong class="text-amber-700 dark:text-amber-300">🩺 Rappel IDE :</strong> ${esc(currentDose.tip)}
        </div>
      `;
    }

    checkBtn.addEventListener("click", checkDose);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkDose();
    });
    newBtn.addEventListener("click", () => {
      currentDose = window.PHARMA_DOSES.generate(doseDiffFilter);
      doseAnswered = false;
      renderDosesView();
    });
  }

  // =========================================================================
  // ONGLET 5 : DÉROULEMENT DE L'ÉVALUATION & ÉCHÉANCES
  // =========================================================================
  const EXAM_MILESTONES = [
    { id: "m_asthme", title: "Asthme & BPCO", sub: "TD 1h · CSI, β2-mimétiques, anticholinergiques, dispositifs" },
    { id: "m_atb", title: "Antibiotiques (S3C5)", sub: "CM 2h + TD 2h · Paroi, ribosome, ADN, folates, incompatibilités" },
    { id: "m_hem", title: "Médicaments de l'hémostase (S3C3)", sub: "TD 2h30 · AAP, HNF/HBPM, TIH, AVK (INR), AOD, fibrinolytiques" },
    { id: "m_hta", title: "Antihypertenseurs / HTA (S3C4)", sub: "CM 2h + TD 2h30 · SRAA, IC, thiazidiques, β-bloquants, RHD" },
    { id: "m_diab", title: "Antidiabétiques (S3C8)", sub: "CM 2h + TD 2h · Insulines, metformine/PCI, sulfamides, GLP-1/SGLT2" },
    { id: "m_psy", title: "Psychotropes & apparentés (S3C7)", sub: "CM 2h + TD 2h · BZD/HAMAC, neuroleptiques/SMN, ISRS, Lithium" },
    { id: "m_s1", title: "Rappels UE 2.11 S1 (10 % de l'épreuve)", sub: "Pharmacodynamie, ADME/CYP450, corticoïdes & Never Events 2024" },
    { id: "m_doses", title: "Calculs de doses complexes", sub: "SAP/PSE (héparine, insuline, nicardipine), débits gtt/min, KCl" },
    { id: "m_quizzbox", title: "Séance rappel QuizzBox (Décembre)", sub: "1h · Prise en main du boîtier & modalités d'évaluation" },
    { id: "m_testmoz", title: "Tests officiels Testmoz (S3 + S1)", sub: "Entraînement en conditions réelles (tout ou rien)" }
  ];

  function renderExamView() {
    const container = document.getElementById("exam-container");
    if (!container) return;

    const remainingFc = DATA.flashcards.filter((c) => getCardState(c.id).status !== "learned").length;
    const remainingQcm = DATA.qcms.filter((q) => qcmProgress[q.id] !== true).length;
    const remainingTotal = remainingFc + remainingQcm;

    let countdownHtml = `<p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Choisis la date de ton partiel ci-dessus pour calculer automatiquement ton compte à rebours et ton rythme de révision quotidien.</p>`;
    if (examDate) {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const target = new Date(examDate + "T00:00:00");
      const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
      if (diffDays > 0) {
        const perDay = Math.max(1, Math.ceil(remainingTotal / diffDays));
        countdownHtml = `
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 tabular-nums">J − ${diffDays}</span>
              <span class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">avant l'évaluation</span>
            </div>
            <div class="px-3 py-1.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 font-semibold">
              Objectif conseillé : ~${perDay} élément${perDay > 1 ? "s" : ""}/jour (${remainingTotal} restants)
            </div>
          </div>
        `;
      } else if (diffDays === 0) {
        countdownHtml = `<div class="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-200 font-bold text-sm">🎯 C'est le Jour J — Bon courage pour ton épreuve UE 2.11 S3 !</div>`;
      } else {
        countdownHtml = `<p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Épreuve passée depuis ${Math.abs(diffDays)} jour${Math.abs(diffDays) > 1 ? "s" : ""}. Tu peux changer la date pour la session suivante.</p>`;
      }
    }

    const doneCount = EXAM_MILESTONES.filter((m) => examChecklist[m.id]).length;
    const checklistHtml = EXAM_MILESTONES.map((m) => {
      const checked = Boolean(examChecklist[m.id]);
      return `
        <label class="flex items-start gap-3 glass-inset rounded-2xl p-3.5 cursor-pointer select-none transition-all ${checked ? "opacity-70" : ""}">
          <input type="checkbox" data-milestone="${m.id}" ${checked ? "checked" : ""} class="milestone-cb mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-0 shrink-0" />
          <div class="min-w-0">
            <p class="text-sm font-semibold ${checked ? "line-through text-slate-500 dark:text-slate-400" : "text-slate-900 dark:text-white"}">${esc(m.title)}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">${esc(m.sub)}</p>
          </div>
        </label>
      `;
    }).join("");

    container.innerHTML = `
      <!-- COMPTE À REBOURS PERSONNALISABLE -->
      <div class="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">📅 Échéance de l'évaluation UE 2.11 S3</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">IFSI Mulhouse · Universitarisation IFSI d'Alsace</p>
          </div>
          <input id="exam-date-input" type="date" value="${esc(examDate)}" class="glass-inset bg-white/80 dark:bg-slate-900/90 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40" />
        </div>
        ${countdownHtml}
      </div>

      <!-- DÉROULEMENT DE L'ÉPREUVE (2h · 40 pts) -->
      <div class="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">⏱️ Déroulement de l'épreuve (2h00 · 40 points)</h3>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">Jusqu'à 10 % de 2.11 S1</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="glass-inset rounded-2xl p-4 space-y-2 border-l-4 border-l-indigo-500">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Partie 1 · 00h00 → 00h45</span>
              <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">20 pts</span>
            </div>
            <h4 class="font-bold text-slate-900 dark:text-white text-sm sm:text-base">QCM sur boîtier QuizzBox</h4>
            <ul class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1 list-disc pl-4">
              <li>Commun aux différents IFSI d'Alsace (45 min).</li>
              <li><strong>Règle tout ou rien</strong> : 1 point uniquement si toutes les bonnes propositions (et aucune fausse) sont cochées.</li>
              <li>Questions <strong>contextualisées</strong> par de mini-situations cliniques.</li>
            </ul>
          </div>

          <div class="glass-inset rounded-2xl p-4 space-y-2 border-l-4 border-l-emerald-500">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Partie 2 · 00h45 → 02h00</span>
              <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">20 pts</span>
            </div>
            <h4 class="font-bold text-slate-900 dark:text-white text-sm sm:text-base">Cœur de métier (IFSI Mulhouse)</h4>
            <ul class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1 list-disc pl-4">
              <li><strong>Calculs de doses complexes</strong> (SAP/PSE, planification de perfusions).</li>
              <li>Effets attendus, effets indésirables, <strong>surveillances cliniques & biologiques</strong>.</li>
              <li>Éducation thérapeutique, regard critique sur une prescription, <strong>Never Events</strong>.</li>
            </ul>
          </div>
        </div>

        <details class="group glass-inset rounded-2xl overflow-hidden">
          <summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none text-sm font-semibold text-sky-700 dark:text-sky-300">
            <span>🔗 Accès officiels QCM Testmoz (IFSI GHRMSA)</span>
            <svg class="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="px-4 pb-4 pt-2 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 border-t border-slate-900/5 dark:border-white/5">
            <p class="text-xs text-slate-500 dark:text-slate-400">Onglet « identifiant étudiant » → NOM en MAJUSCULES + mot de passe ci-dessous (pas de corrigé sur Testmoz, les corrigés expliqués sont dans l'onglet QCM de PharmaS3).</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a href="https://testmoz.com/2377229" target="_blank" rel="noopener" class="glass-inset rounded-xl p-3 hover:border-indigo-400 transition-all block">
                <p class="font-bold text-indigo-600 dark:text-indigo-400">Semestre 3 (27 Q)</p>
                <p class="text-xs">Mdp : <code class="font-bold">211S3</code></p>
              </a>
              <a href="https://testmoz.com/2372431" target="_blank" rel="noopener" class="glass-inset rounded-xl p-3 hover:border-indigo-400 transition-all block">
                <p class="font-bold text-sky-600 dark:text-sky-400">Semestre 1 (22 Q)</p>
                <p class="text-xs">Mdp : <code class="font-bold">B1CCS1</code></p>
              </a>
              <a href="https://testmoz.com/2377297" target="_blank" rel="noopener" class="glass-inset rounded-xl p-3 hover:border-indigo-400 transition-all block">
                <p class="font-bold text-slate-600 dark:text-slate-300">Semestre 5 (27 Q)</p>
                <p class="text-xs">Mdp : <code class="font-bold">211S5</code></p>
              </a>
            </div>
          </div>
        </details>
      </div>

      <!-- CHECKLIST DES ÉCHÉANCES & RÉVISIONS -->
      <div class="glass-card rounded-3xl p-5 sm:p-6 space-y-3.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">✅ Plan d'enseignement & Check-list révisions</h3>
          <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">${doneCount} / ${EXAM_MILESTONES.length} cochés</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">${checklistHtml}</div>
      </div>
    `;

    const dateInput = document.getElementById("exam-date-input");
    if (dateInput) {
      dateInput.addEventListener("change", (e) => {
        examDate = e.target.value;
        saveJSON(STORAGE_EXAM_DATE, examDate);
        triggerSyncPush();
        renderExamView();
      });
    }

    container.querySelectorAll(".milestone-cb").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        examChecklist[e.target.dataset.milestone] = e.target.checked;
        saveJSON(STORAGE_CHECKLIST, examChecklist);
        triggerSyncPush();
        renderExamView();
      });
    });
  }

  // =========================================================================
  // ONGLET 6 : SUIVI & PROGRESSION (Graphiques SVG, 7 jours, Chapitres, Difficultés)
  // =========================================================================
  function renderStatsView() {
    const container = document.getElementById("stats-container");
    if (!container) return;

    const totalFc = DATA.flashcards.length;
    let fcLearned = 0, fcLearning = 0;
    DATA.flashcards.forEach((c) => {
      const st = getCardState(c.id).status;
      if (st === "learned") fcLearned++;
      else if (st === "learning") fcLearning++;
    });

    const totalQcm = DATA.qcms.length;
    const qcmPassed = DATA.qcms.filter((q) => qcmProgress[q.id] === true).length;
    const qcmFailedList = DATA.qcms.filter((q) => qcmProgress[q.id] === false);
    const qcmAttempted = qcmPassed + qcmFailedList.length;
    const qcmRate = qcmAttempted ? Math.round((qcmPassed / qcmAttempted) * 100) : 0;

    const doseRate = doseStats.total ? Math.round((doseStats.ok / doseStats.total) * 100) : 0;
    const globalTotal = totalFc + totalQcm;
    const globalDone = fcLearned + qcmPassed;
    const globalPct = globalTotal ? Math.round((globalDone / globalTotal) * 100) : 0;
    const dayStreak = computeDayStreak();

    // SVG Donut Ring
    const radius = 52;
    const circ = 2 * Math.PI * radius;
    const dashOffset = circ * (1 - globalPct / 100);

    // 7-day Activity Bar Chart
    const dayNames = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = todayKey(i);
      last7.push({
        label: i === 0 ? "Auj." : dayNames[d.getDay()],
        count: dailyHistory[k] || 0,
        isToday: i === 0
      });
    }
    const maxAct = Math.max(5, ...last7.map((x) => x.count));
    const activityBarsHtml = last7
      .map((d) => {
        const hPct = Math.max(6, Math.round((d.count / maxAct) * 100));
        return `
          <div class="flex-1 flex flex-col items-center gap-1.5">
            <span class="text-[11px] font-bold tabular-nums ${d.count > 0 ? "text-indigo-600 dark:text-indigo-300" : "text-slate-400"}">${d.count}</span>
            <div class="w-full max-w-[34px] h-28 glass-inset rounded-xl flex items-end p-1 overflow-hidden">
              <div class="w-full rounded-lg transition-all duration-500 ${
                d.isToday
                  ? "bg-gradient-to-t from-indigo-600 to-sky-400"
                  : d.count > 0
                  ? "bg-indigo-500/75 dark:bg-indigo-400/70"
                  : "bg-slate-300/40 dark:bg-white/10"
              }" style="height: ${hPct}%"></div>
            </div>
            <span class="text-[11px] font-medium ${d.isToday ? "text-slate-900 dark:text-white font-bold" : "text-slate-500 dark:text-slate-400"}">${d.label}</span>
          </div>
        `;
      })
      .join("");

    // Mastery by Chapter (stacked horizontal bars)
    const chapterRowsHtml = CHAPTERS.filter((c) => c.id !== "all")
      .map((ch) => {
        const chFc = DATA.flashcards.filter((c) => c.chapter === ch.id);
        const chQcm = DATA.qcms.filter((q) => q.chapter === ch.id);
        const learned = chFc.filter((c) => getCardState(c.id).status === "learned").length;
        const learning = chFc.filter((c) => getCardState(c.id).status === "learning").length;
        const qPassed = chQcm.filter((q) => qcmProgress[q.id] === true).length;
        const pctLearned = chFc.length ? Math.round((learned / chFc.length) * 100) : 0;
        const pctLearning = chFc.length ? Math.round((learning / chFc.length) * 100) : 0;

        return `
          <div class="glass-inset rounded-2xl p-3.5 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="font-semibold text-sm text-slate-900 dark:text-white truncate">${esc(ch.label)}</span>
                <span class="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 font-semibold shrink-0">${qPassed}/${chQcm.length} QCM</span>
              </div>
              <button data-jump-chapter="${ch.id}" class="jump-chapter-btn text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0">Réviser →</button>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden flex">
              <div class="bg-emerald-500 h-full transition-all duration-500" style="width:${pctLearned}%"></div>
              <div class="bg-amber-400 h-full transition-all duration-500" style="width:${pctLearning}%"></div>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>${learned} apprises · ${learning} en cours · ${chFc.length - learned - learning} nouvelles</span>
              <span class="font-bold text-slate-700 dark:text-slate-200">${pctLearned}%</span>
            </div>
          </div>
        `;
      })
      .join("");

    // Mastery by Difficulty
    const diffRowsHtml = [1, 2, 3]
      .map((lvl) => {
        const m = DIFF_META[lvl];
        const fcs = DATA.flashcards.filter((c) => getFlashcardLevel(c) === lvl);
        const qcms = DATA.qcms.filter((q) => getQcmLevel(q) === lvl);
        const done = fcs.filter((c) => getCardState(c.id).status === "learned").length + qcms.filter((q) => qcmProgress[q.id] === true).length;
        const tot = fcs.length + qcms.length;
        const pct = tot ? Math.round((done / tot) * 100) : 0;
        const barColor = lvl === 1 ? "bg-emerald-500" : lvl === 2 ? "bg-amber-400" : "bg-rose-500";
        return `
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-slate-800 dark:text-slate-100">${m.dot} ${m.label}</span>
              <span class="text-slate-500 dark:text-slate-400 tabular-nums"><strong class="text-slate-900 dark:text-white">${done}/${tot}</strong> (${pct}%)</span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
              <div class="${barColor} h-full rounded-full transition-all duration-500" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Weak spots (failed QCMs)
    const weakHtml = qcmFailedList.length
      ? qcmFailedList
          .slice(0, 6)
          .map((q) => {
            const ch = getChapterMeta(q.chapter);
            return `
              <button data-retry-qcm="${q.id}" data-retry-chapter="${q.chapter}" class="retry-qcm-btn w-full text-left glass-inset rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 hover:scale-[1.005] transition-all">
                <div class="min-w-0">
                  <span class="text-[11px] font-semibold text-rose-600 dark:text-rose-400">${esc(ch.short)} · QCM à revoir</span>
                  <p class="text-xs sm:text-sm text-slate-800 dark:text-slate-100 truncate font-medium">${esc(q.question)}</p>
                </div>
                <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">Refaire →</span>
              </button>
            `;
          })
          .join("")
      : `<p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Aucun QCM raté pour l'instant — continue comme ça !</p>`;

    container.innerHTML = `
      <!-- HERO : Donut global + 4 KPIs -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div class="md:col-span-5 glass-card rounded-3xl p-5 flex items-center gap-5">
          <div class="relative w-32 h-32 shrink-0 flex items-center justify-center">
            <svg class="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#6366f1"/>
                  <stop offset="100%" stop-color="#10b981"/>
                </linearGradient>
              </defs>
              <circle cx="64" cy="64" r="${radius}" fill="none" stroke="currentColor" class="text-slate-200/80 dark:text-white/10" stroke-width="11"/>
              <circle cx="64" cy="64" r="${radius}" fill="none" stroke="url(#ringGrad)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" style="transition: stroke-dashoffset 0.6s ease"/>
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">${globalPct}%</span>
              <span class="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">Maîtrise</span>
            </div>
          </div>
          <div class="space-y-1.5">
            <h2 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Progression UE 2.11</h2>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug"><strong>${globalDone}</strong> éléments validés sur <strong>${globalTotal}</strong> (Flashcards + QCM).</p>
            <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold">
              🔥 Série : ${dayStreak} jour${dayStreak > 1 ? "s" : ""}
            </div>
          </div>
        </div>

        <div class="md:col-span-7 grid grid-cols-2 gap-3">
          <div class="glass-card rounded-2xl p-4 flex flex-col justify-between">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">Flashcards apprises</span>
            <div class="mt-2 flex items-baseline gap-1.5">
              <span class="text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">${fcLearned}</span>
              <span class="text-xs text-slate-500 dark:text-slate-400">/ ${totalFc} (${fcLearning} en cours)</span>
            </div>
          </div>
          <div class="glass-card rounded-2xl p-4 flex flex-col justify-between">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">QCM Conditions Exam</span>
            <div class="mt-2 flex items-baseline gap-1.5">
              <span class="text-2xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">${qcmPassed}/${totalQcm}</span>
              <span class="text-xs text-slate-500 dark:text-slate-400">${qcmAttempted ? `(${qcmRate}% réussite)` : "(non tenté)"}</span>
            </div>
          </div>
          <div class="glass-card rounded-2xl p-4 flex flex-col justify-between">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">Calculs de doses</span>
            <div class="mt-2 flex items-baseline gap-1.5">
              <span class="text-2xl font-bold text-sky-600 dark:text-sky-400 tabular-nums">${doseStats.ok}/${doseStats.total}</span>
              <span class="text-xs text-slate-500 dark:text-slate-400">${doseStats.total ? `(${doseRate}%)` : "(à tester)"}</span>
            </div>
          </div>
          <div class="glass-card rounded-2xl p-4 flex flex-col justify-between">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">Activité aujourd'hui</span>
            <div class="mt-2 flex items-baseline gap-1.5">
              <span class="text-2xl font-bold text-violet-600 dark:text-violet-400 tabular-nums">${dailyHistory[todayKey(0)] || 0}</span>
              <span class="text-xs text-slate-500 dark:text-slate-400">exercices faits</span>
            </div>
          </div>
        </div>
      </div>

      <!-- GRAPHIQUES : 7 derniers jours + Par difficulté -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 glass-card rounded-3xl p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">📊 Activité des 7 derniers jours</h3>
            <span class="text-xs text-slate-500 dark:text-slate-400">Exercices / jour</span>
          </div>
          <div class="flex items-end justify-between gap-2 pt-2">${activityBarsHtml}</div>
        </div>

        <div class="lg:col-span-5 glass-card rounded-3xl p-5 space-y-4">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">🎯 Maîtrise par difficulté</h3>
          <div class="space-y-3.5 pt-1">${diffRowsHtml}</div>
        </div>
      </div>

      <!-- MAÎTRISE PAR CHAPITRE -->
      <div class="glass-card rounded-3xl p-5 space-y-3.5">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">📚 Progression par chapitre</h3>
          <div class="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Appris</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>En cours</span>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${chapterRowsHtml}</div>
      </div>

      <!-- POINTS FAIBLES À RETRAVAILLER -->
      <div class="glass-card rounded-3xl p-5 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">⚡ QCM à retravailler en priorité (${qcmFailedList.length})</h3>
        <div class="space-y-2">${weakHtml}</div>
      </div>
    `;

    container.querySelectorAll(".jump-chapter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapter = btn.dataset.jumpChapter;
        recentIds = [];
        currentCard = null;
        cardRevealed = false;
        renderChapterBar();
        switchTab("flashcards");
      });
    });

    container.querySelectorAll(".retry-qcm-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.retryQcm;
        activeChapter = btn.dataset.retryChapter;
        qcmDiffFilter = 0;
        const diffSel = document.getElementById("qcm-diff-filter");
        if (diffSel) diffSel.value = "0";
        renderChapterBar();
        const list = getFilteredQcms();
        const idx = list.findIndex((x) => x.id === targetId);
        qcmIndex = idx >= 0 ? idx : 0;
        qcmSelected.clear();
        qcmSubmitted = false;
        switchTab("qcm");
      });
    });
  }

  // =========================================================================
  // INITIALISATION
  // =========================================================================
  function init() {
    document.getElementById("session-count").textContent = String(sessionCount);

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    const resetSessionBtn = document.getElementById("reset-session-btn");
    if (resetSessionBtn) {
      resetSessionBtn.addEventListener("click", () => {
        sessionCount = 0;
        saveJSON(STORAGE_SESSION, 0);
        document.getElementById("session-count").textContent = "0";
      });
    }

    const fcTagSelect = document.getElementById("fc-tag-filter");
    if (fcTagSelect) {
      fcTagSelect.addEventListener("change", (e) => {
        fcTagFilter = e.target.value;
        recentIds = [];
        currentCard = null;
        cardRevealed = false;
        renderFlashcardsView();
      });
    }

    const fcDiffSelect = document.getElementById("fc-diff-filter");
    if (fcDiffSelect) {
      fcDiffSelect.addEventListener("change", (e) => {
        fcDiffFilter = Number(e.target.value) || 0;
        recentIds = [];
        currentCard = null;
        cardRevealed = false;
        renderFlashcardsView();
      });
    }

    const qcmDiffSelect = document.getElementById("qcm-diff-filter");
    if (qcmDiffSelect) {
      qcmDiffSelect.addEventListener("change", (e) => {
        qcmDiffFilter = Number(e.target.value) || 0;
        qcmIndex = 0;
        qcmSelected.clear();
        qcmSubmitted = false;
        renderQcmView();
      });
    }

    const strictToggle = document.getElementById("qcm-strict-toggle");
    if (strictToggle) {
      strictToggle.addEventListener("change", (e) => {
        qcmStrictMode = e.target.checked;
        renderQcmView();
      });
    }

    const qcmNavPrev = document.getElementById("qcm-nav-prev");
    const qcmNavNext = document.getElementById("qcm-nav-next");
    if (qcmNavPrev) {
      qcmNavPrev.addEventListener("click", () => {
        const list = getFilteredQcms();
        if (!list.length) return;
        qcmIndex = (qcmIndex - 1 + list.length) % list.length;
        qcmSelected.clear();
        qcmSubmitted = false;
        renderQcmView();
      });
    }
    if (qcmNavNext) {
      qcmNavNext.addEventListener("click", () => {
        const list = getFilteredQcms();
        if (!list.length) return;
        qcmIndex = (qcmIndex + 1) % list.length;
        qcmSelected.clear();
        qcmSubmitted = false;
        renderQcmView();
      });
    }

    const ficheSearch = document.getElementById("fiche-search");
    if (ficheSearch) {
      ficheSearch.addEventListener("input", (e) => {
        ficheQuery = e.target.value;
        renderFichesView();
      });
    }

    const expandAllBtn = document.getElementById("fiches-expand-btn");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        fichesExpandAll = !fichesExpandAll;
        expandAllBtn.textContent = fichesExpandAll ? "Tout replier" : "Tout déplier";
        renderFichesView();
      });
    }

    document.querySelectorAll(".dose-diff-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        doseDiffFilter = Number(btn.dataset.doseLevel) || 0;
        currentDose = window.PHARMA_DOSES.generate(doseDiffFilter);
        doseAnswered = false;
        renderDosesView();
      });
    });

    const resetAllBtn = document.getElementById("reset-all-progress");
    if (resetAllBtn) {
      resetAllBtn.addEventListener("click", () => {
        if (!confirm("Réinitialiser toute ta progression (Flashcards, QCM, Doses et historique) ?")) return;
        fcProgress = {};
        qcmProgress = {};
        dailyHistory = {};
        doseStats = { ok: 0, total: 0 };
        sessionCount = 0;
        recentIds = [];
        currentCard = null;
        cardRevealed = false;
        qcmSelected.clear();
        qcmSubmitted = false;
        saveJSON(STORAGE_FC, {});
        saveJSON(STORAGE_QCM, {});
        saveJSON(STORAGE_HISTORY, {});
        saveJSON(STORAGE_DOSES, { ok: 0, total: 0 });
        saveJSON(STORAGE_SESSION, 0);
        document.getElementById("session-count").textContent = "0";
        if (window.PHARMA_SYNC) window.PHARMA_SYNC.pushNow();
        renderActiveTab();
      });
    }

    // --- Modale & Moteur de Synchronisation Cloud (Supabase) ---
    const syncModal = document.getElementById("sync-modal");
    const syncOpenBtn = document.getElementById("sync-open-btn");
    const syncCloseBtn = document.getElementById("sync-close-btn");
    const syncDot = document.getElementById("sync-dot");
    const syncBtnLabel = document.getElementById("sync-btn-label");
    const syncLoggedIn = document.getElementById("sync-logged-in");
    const syncAuthForm = document.getElementById("sync-auth-form");
    const syncEmailEl = document.getElementById("sync-email");
    const syncPassEl = document.getElementById("sync-password");
    const syncMsgEl = document.getElementById("sync-msg");
    const syncSubmitBtn = document.getElementById("sync-submit-btn");
    const syncModeLogin = document.getElementById("sync-mode-login");
    const syncModeSignup = document.getElementById("sync-mode-signup");
    const syncUserEmail = document.getElementById("sync-user-email");
    const syncStatusDetail = document.getElementById("sync-status-detail");
    const syncNowBtn = document.getElementById("sync-now-btn");
    const syncLogoutBtn = document.getElementById("sync-logout-btn");
    let syncAuthMode = "login";

    function showSyncMsg(text, isError) {
      if (!syncMsgEl) return;
      syncMsgEl.textContent = text;
      syncMsgEl.className = `text-xs font-medium rounded-xl px-3 py-2 ${
        isError
          ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30"
          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
      }`;
      syncMsgEl.classList.remove("hidden");
    }

    function setSyncMode(mode) {
      syncAuthMode = mode;
      const isLogin = mode === "login";
      if (syncModeLogin) {
        syncModeLogin.className = `py-2 rounded-xl text-xs font-semibold transition-all ${
          isLogin ? "bg-indigo-600 text-white" : "text-slate-600 dark:text-slate-300"
        }`;
      }
      if (syncModeSignup) {
        syncModeSignup.className = `py-2 rounded-xl text-xs font-semibold transition-all ${
          !isLogin ? "bg-indigo-600 text-white" : "text-slate-600 dark:text-slate-300"
        }`;
      }
      if (syncSubmitBtn) {
        syncSubmitBtn.textContent = isLogin ? "Se connecter & synchroniser" : "Créer mon compte cloud";
      }
      if (syncMsgEl) syncMsgEl.classList.add("hidden");
    }

    if (syncModeLogin) syncModeLogin.addEventListener("click", () => setSyncMode("login"));
    if (syncModeSignup) syncModeSignup.addEventListener("click", () => setSyncMode("signup"));

    if (syncOpenBtn && syncModal) {
      syncOpenBtn.addEventListener("click", () => syncModal.classList.remove("hidden"));
    }
    if (syncCloseBtn && syncModal) {
      syncCloseBtn.addEventListener("click", () => syncModal.classList.add("hidden"));
    }
    if (syncModal) {
      syncModal.addEventListener("click", (e) => {
        if (e.target === syncModal) syncModal.classList.add("hidden");
      });
    }

    if (syncAuthForm) {
      syncAuthForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!window.PHARMA_SYNC) return;
        const email = syncEmailEl.value.trim();
        const pass = syncPassEl.value;
        syncSubmitBtn.disabled = true;
        syncSubmitBtn.textContent = "Connexion…";
        const res =
          syncAuthMode === "login"
            ? await window.PHARMA_SYNC.signIn(email, pass)
            : await window.PHARMA_SYNC.signUp(email, pass);
        syncSubmitBtn.disabled = false;
        setSyncMode(syncAuthMode);
        if (res.error) {
          showSyncMsg(res.error, true);
        } else if (res.needsConfirm) {
          showSyncMsg("Compte créé ! Vérifie ta boîte mail pour confirmer, puis connecte-toi.", false);
        } else {
          syncPassEl.value = "";
          if (syncMsgEl) syncMsgEl.classList.add("hidden");
        }
      });
    }

    if (syncNowBtn) {
      syncNowBtn.addEventListener("click", () => {
        if (window.PHARMA_SYNC) window.PHARMA_SYNC.pullAndMerge();
      });
    }
    if (syncLogoutBtn) {
      syncLogoutBtn.addEventListener("click", () => {
        if (window.PHARMA_SYNC) window.PHARMA_SYNC.signOut();
      });
    }

    if (window.PHARMA_SYNC) {
      window.PHARMA_SYNC.start({
        getLocalState: () => ({
          fc_progress: fcProgress,
          qcm_progress: qcmProgress,
          daily_history: dailyHistory,
          dose_stats: doseStats,
          exam_date: examDate,
          exam_checklist: examChecklist
        }),
        applyMergedState: (merged) => {
          fcProgress = merged.fc_progress || {};
          qcmProgress = merged.qcm_progress || {};
          dailyHistory = merged.daily_history || {};
          doseStats = merged.dose_stats || { ok: 0, total: 0 };
          examDate = merged.exam_date || "";
          examChecklist = merged.exam_checklist || {};
          saveJSON(STORAGE_FC, fcProgress);
          saveJSON(STORAGE_QCM, qcmProgress);
          saveJSON(STORAGE_HISTORY, dailyHistory);
          saveJSON(STORAGE_DOSES, doseStats);
          saveJSON(STORAGE_EXAM_DATE, examDate);
          saveJSON(STORAGE_CHECKLIST, examChecklist);
          renderActiveTab();
        },
        onStatusChange: (state, user, detail) => {
          if (syncLoggedIn && syncAuthForm) {
            const isConnected = Boolean(user);
            syncLoggedIn.classList.toggle("hidden", !isConnected);
            syncAuthForm.classList.toggle("hidden", isConnected);
            if (isConnected && syncUserEmail) syncUserEmail.textContent = user.email || "";
          }
          if (syncStatusDetail && detail) syncStatusDetail.textContent = detail;
          if (syncDot && syncBtnLabel) {
            if (state === "synced") {
              syncDot.className = "w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]";
              syncBtnLabel.textContent = "Synchro";
            } else if (state === "syncing") {
              syncDot.className = "w-2 h-2 rounded-full bg-amber-400 animate-pulse";
              syncBtnLabel.textContent = "Sync…";
            } else if (state === "offline") {
              syncDot.className = "w-2 h-2 rounded-full bg-amber-500";
              syncBtnLabel.textContent = "Hors-ligne";
            } else {
              syncDot.className = "w-2 h-2 rounded-full bg-slate-400";
              syncBtnLabel.textContent = "Sync";
            }
          }
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      const tag = e.target.tagName;
      if (activeTab !== "flashcards" || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "BUTTON") return;
      if (e.code === "Space" && !cardRevealed) {
        e.preventDefault();
        cardRevealed = true;
        renderFlashcardsView();
      } else if (cardRevealed && (e.key === "ArrowLeft" || e.key === "1")) {
        gradeFlashcard(false);
      } else if (cardRevealed && (e.key === "ArrowRight" || e.key === "2")) {
        gradeFlashcard(true);
      }
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    renderChapterBar();
    switchTab("flashcards");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
