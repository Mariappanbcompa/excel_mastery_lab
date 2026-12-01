<<<<<<< HEAD
function setActiveView(viewName) {
  state.currentView = viewName;
  if (el.frontPageView) el.frontPageView.classList.toggle('hidden', viewName !== 'home');
  if (el.labWorkspaceView) el.labWorkspaceView.classList.toggle('hidden', viewName !== 'lab');
  if (el.historyView) el.historyView.classList.toggle('hidden', viewName !== 'history');
  if (el.headerSearchWrap) {
    el.headerSearchWrap.classList.toggle('hidden', viewName === 'lab');
  }
  if (el.tierTabsNav) {
    el.tierTabsNav.classList.toggle('hidden', viewName !== 'lab');
    el.tierTabsNav.classList.toggle('flex', viewName === 'lab');
  }
  if (el.headerProgressBadge) {
    el.headerProgressBadge.classList.toggle('hidden', viewName !== 'lab');
    el.headerProgressBadge.classList.toggle('flex', viewName === 'lab');
  }

  const activeCls = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap bg-[#0b5c30] text-white shadow-xs';
  const idleCls = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';
  if (el.navHomeBtn) el.navHomeBtn.className = viewName === 'home' ? activeCls : idleCls;
  if (el.navLabBtn) el.navLabBtn.className = viewName === 'lab' ? activeCls : idleCls;
  if (el.navHistoryBtn) el.navHistoryBtn.className = viewName === 'history' ? activeCls : idleCls;

  if (viewName === 'home') renderFrontPage();
  if (viewName === 'history') renderHistoryView();
  if (viewName === 'lab') {
    renderSpreadsheetGrid();
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function getTierStats(tierId) {
  const tierExercises = ALL_EXERCISES.filter((e) => e.tier === tierId);
  const totalFormulas = tierExercises.length;
  const totalStages = totalFormulas * 3;
  let doneFormulas = 0;
  let doneStages = 0;
  tierExercises.forEach((ex) => {
    if (state.completedIds.has(ex.id)) doneFormulas++;
    [1, 2, 3].forEach((s) => {
      if (state.completedStages.has(`${ex.id}_${s}`)) doneStages++;
    });
  });
  const pct = totalStages > 0 ? Math.round((doneStages / totalStages) * 100) : 0;
  return { totalFormulas, totalStages, doneFormulas, doneStages, pct };
}

function renderFrontPage() {
  const totalFormulas = ALL_EXERCISES.length;
  const totalStages = totalFormulas * 3;
  if (el.frontPageMasterySummary) {
    el.frontPageMasterySummary.textContent = `${state.completedIds.size} / ${totalFormulas} Formulas • ${state.completedStages.size} / ${totalStages} Stages`;
  }
  if (el.startLabLabel) {
    el.startLabLabel.textContent =
      state.lastVisited && state.completedStages.size > 0
        ? `Resume Lab (${state.lastVisited.exerciseId}) →`
        : 'Start Lab →';
  }

  if (el.homeTierFilterTabs) {
    const tabs = [{ id: 'All', label: 'All Tiers' }, ...TIER_DEFINITIONS];
    el.homeTierFilterTabs.innerHTML = tabs.map((t) => {
      const active = t.id === (state.homeTierFilter || 'All');
      const cls = active
        ? 'bg-excel-600 text-white font-bold shadow-xs'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-semibold';
      return `<button type="button" data-home-tier="${t.id}" class="px-3 py-1.5 rounded-lg text-xs transition-all whitespace-nowrap ${cls}">${t.label}</button>`;
    }).join('');

    el.homeTierFilterTabs.querySelectorAll('button[data-home-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.homeTierFilter = btn.getAttribute('data-home-tier');
        renderFrontPage();
      });
    });
  }

  if (!el.frontPageTierCards) return;

  const tierMeta = {
    Basic: {
      badge: 'FOUNDATION',
      desc: 'Core math, logic, text, date, and statistical formulas.',
      keys: ['SUM', 'IF', 'VLOOKUP', 'COUNT'],
      iconSvg: `<svg viewBox="0 0 64 64" class="w-16 h-16 shrink-0" fill="none"><rect x="8" y="8" width="48" height="48" rx="10" class="fill-emerald-100 dark:fill-emerald-950/70 stroke-[#107c41]" stroke-width="2"/><rect x="14" y="18" width="24" height="28" rx="4" fill="#107c41"/><text x="26" y="37" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#fff">X</text><path d="M42 24H50M42 32H50M42 40H50" stroke="#107c41" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    Mid: {
      badge: 'INTERMEDIATE',
      desc: 'Conditional aggregations, lookups, and data cleaning.',
      keys: ['SUMIFS', 'INDEX/MATCH', 'FILTER'],
      iconSvg: `<svg viewBox="0 0 64 64" class="w-16 h-16 shrink-0" fill="none"><rect x="8" y="8" width="48" height="48" rx="10" class="fill-emerald-100 dark:fill-emerald-950/70 stroke-[#107c41]" stroke-width="2"/><rect x="18" y="34" width="6" height="14" rx="1.5" fill="#34d399"/><rect x="27" y="26" width="6" height="22" rx="1.5" fill="#107c41"/><rect x="36" y="20" width="6" height="28" rx="1.5" fill="#0b5c30"/><circle cx="44" cy="40" r="8" class="fill-white dark:fill-slate-900 stroke-[#0b5c30]" stroke-width="2.5"/><path d="M50 46L55 51" stroke="#0b5c30" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    Advanced: {
      badge: 'EXPERT',
      desc: 'Dynamic arrays, XLOOKUP, INDEX/MATCH, and OFFSET.',
      keys: ['XLOOKUP', 'FILTER', 'OFFSET'],
      iconSvg: `<svg viewBox="0 0 64 64" class="w-16 h-16 shrink-0" fill="none"><rect x="8" y="10" width="48" height="36" rx="6" class="fill-emerald-100 dark:fill-emerald-950/70 stroke-[#107c41]" stroke-width="2"/><path d="M16 36L26 26L34 31L46 18" stroke="#107c41" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 18H46V24" stroke="#107c41" stroke-width="2.5" stroke-linecap="round"/><path d="M24 52H40M32 46V52" stroke="#107c41" stroke-width="2.5" stroke-linecap="round"/></svg>`
    }
  };

  const visibleTiers =
    state.homeTierFilter && state.homeTierFilter !== 'All'
      ? TIER_DEFINITIONS.filter((t) => t.id === state.homeTierFilter)
      : TIER_DEFINITIONS;

  el.frontPageTierCards.innerHTML = visibleTiers.map((t) => {
    const st = getTierStats(t.id);
    const meta = tierMeta[t.id] || { badge: t.id.toUpperCase(), desc: '', keys: [], iconSvg: '' };
    const chips = meta.keys.map((k) => `<span class="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 dark:text-slate-300"><span class="text-[#107c41] dark:text-emerald-400">✓</span>${k}</span>`).join('');
    return `
      <div class="bg-white dark:bg-[#131A17] rounded-2xl border border-slate-200 dark:border-emerald-900/40 shadow-sm overflow-hidden flex flex-col justify-between">
        <div class="p-4 sm:p-5 flex items-start gap-4">
          ${meta.iconSvg}
          <div class="flex-1 min-w-0 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-[#0b5c30] dark:bg-emerald-950 dark:text-emerald-300">
                ${meta.badge}
              </span>
              <span class="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">${st.doneStages} / ${st.totalStages} Stages</span>
            </div>
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${t.label}</h3>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">${meta.desc}</p>
            <div class="flex items-center justify-between gap-3 pt-1">
              <div class="flex-1 space-y-1">
                <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div class="h-full bg-[#107c41] dark:bg-emerald-500 transition-all duration-300" style="width: ${st.pct}%"></div>
                </div>
                <div class="text-[11px] font-semibold text-slate-600 dark:text-slate-300">${st.doneFormulas} / ${st.totalFormulas} Mastered</div>
              </div>
              <button type="button" data-launch-tier="${t.id}" class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white transition-colors shrink-0">
                Start Tier &rarr;
              </button>
            </div>
          </div>
        </div>
        <div class="px-4 py-2.5 bg-slate-50 dark:bg-[#0F1512] border-t border-slate-100 dark:border-emerald-950/60 flex flex-wrap items-center gap-3">
          ${chips}
        </div>
      </div>
    `;
  }).join('');

  el.frontPageTierCards.querySelectorAll('button[data-launch-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTier = btn.getAttribute('data-launch-tier');
      state.activeCategory = 'All';
      state.searchQuery = '';
      state.activeStage = 1;
      const list = getFilteredExercises();
      if (list.length > 0) state.activeExerciseId = list[0].id;
      loadCurrentExercise();
      setActiveView('lab');
    });
  });
}

function renderHistoryView() {
  const totalFormulas = ALL_EXERCISES.length;
  const totalStages = totalFormulas * 3;
  const overallPct = totalStages > 0 ? Math.round((state.completedStages.size / totalStages) * 100) : 0;

  if (el.historySummaryGrid) {
    const cards = [
      {
        title: 'Overall Mastery',
        main: `${state.completedIds.size} / ${totalFormulas}`,
        sub: `${state.completedStages.size} / ${totalStages} Stages (${overallPct}%)`,
        pct: overallPct
      },
      ...TIER_DEFINITIONS.map((t) => {
        const st = getTierStats(t.id);
        return {
          title: t.label,
          main: `${st.doneFormulas} / ${st.totalFormulas}`,
          sub: `${st.doneStages} / ${st.totalStages} Stages (${st.pct}%)`,
          pct: st.pct
        };
      })
    ];

    el.historySummaryGrid.innerHTML = cards.map((c) => `
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">${c.title}</div>
        <div class="text-2xl font-extrabold text-slate-900 dark:text-white">${c.main}</div>
        <div class="text-xs text-slate-500 dark:text-slate-400">${c.sub}</div>
        <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div class="h-full bg-excel-600 dark:bg-emerald-500 transition-all duration-300" style="width: ${c.pct}%"></div>
        </div>
      </div>
    `).join('');
  }

  if (!el.historyListContainer) return;
  const tierFilter = state.historyTierFilter || 'All';
  const searchQ = (state.historySearchQuery || '').trim().toLowerCase();
  const stageNames = { 1: 'Stage 1: Normal', 2: 'Stage 2: Medium', 3: 'Stage 3: Hard' };

  let rows = [];
  if (tierFilter === 'Weak') {
    rows = Array.from(state.weakSpots).map((key) => {
      const [formulaId, stageStr] = key.split('_');
      const exObj = ALL_EXERCISES.find((e) => e.id === formulaId);
      return {
        key,
        formulaId,
        stage: Number(stageStr) || 1,
        tier: exObj ? exObj.tier : 'Basic',
        timestamp: null,
        isWeak: true,
        isSolved: state.completedStages.has(key)
      };
    });
  } else {
    rows = [...(state.completionHistory || [])].reverse().map((item) => ({
      ...item,
      isWeak: state.weakSpots.has(item.key),
      isSolved: true
    }));
    if (tierFilter !== 'All') {
      rows = rows.filter((r) => r.tier === tierFilter);
    }
  }

  if (searchQ) {
    rows = rows.filter((r) => r.formulaId.toLowerCase().includes(searchQ));
  }

  if (rows.length === 0) {
    el.historyListContainer.innerHTML = `
      <div class="text-center py-8 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        ${tierFilter === 'Weak' ? 'No weak spots recorded yet.' : 'No matching completed stages found.'}
      </div>
    `;
    return;
  }

  el.historyListContainer.innerHTML = rows.map((item) => {
    const dt = item.timestamp ? new Date(item.timestamp).toLocaleString() : (item.isSolved ? 'Solved after retry' : 'Needs Retry');
    const weakBadge = item.isWeak
      ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Weak Spot</span>`
      : '';
    return `
      <div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="px-2 py-0.5 rounded-md font-mono text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">${escapeHtml(item.formulaId)}</span>
          <span class="text-xs font-semibold text-slate-700 dark:text-slate-200">${stageNames[item.stage] || `Stage ${item.stage}`}</span>
          <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${escapeHtml(item.tier)}</span>
          ${weakBadge}
        </div>
        <div class="flex items-center gap-3">
          <span class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(dt)}</span>
          <button type="button" data-open-formula="${escapeHtml(item.formulaId)}" data-open-tier="${escapeHtml(item.tier)}" data-open-stage="${item.stage}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-excel-600 hover:bg-excel-700 text-white transition-colors">
            Jump to Formula
          </button>
        </div>
      </div>
    `;
  }).join('');

  el.historyListContainer.querySelectorAll('button[data-open-formula]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTier = btn.getAttribute('data-open-tier');
      state.activeExerciseId = btn.getAttribute('data-open-formula');
      state.activeStage = Number(btn.getAttribute('data-open-stage')) || 1;
      loadCurrentExercise();
      setActiveView('lab');
    });
  });
}

=======
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
// =========================================================================
// 10. UI NAVIGATION & EXERCISE LOADING
// =========================================================================
function getFilteredExercises() {
  if (state.activeTier === 'Sandbox') return [SANDBOX_EXERCISE];
  return ALL_EXERCISES.filter((ex) => {
    const matchTier = ex.tier === state.activeTier;
    const matchCat = state.activeCategory === 'All' || ex.category === state.activeCategory;
    const q = state.searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      ex.id.toLowerCase().includes(q) ||
      ex.category.toLowerCase().includes(q) ||
      ex.explanation.toLowerCase().includes(q);
    return matchTier && matchCat && matchSearch;
  });
}

function renderTierTabs() {
  el.tierTabsNav.innerHTML = TIER_DEFINITIONS.map((t) => {
    const active = t.id === state.activeTier;
    const cls = active
      ? 'bg-white dark:bg-slate-900 text-excel-700 dark:text-emerald-400 shadow-xs font-bold'
      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold';
    return `<button type="button" data-tier="${t.id}" class="px-3 py-1.5 rounded-lg text-xs transition-all whitespace-nowrap ${cls}">${t.label}</button>`;
  }).join('');

  el.tierTabsNav.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTier = btn.getAttribute('data-tier');
      state.activeCategory = 'All';
      state.searchQuery = '';
<<<<<<< HEAD
      state.activeStage = 1;
=======
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
      if (el.formulaSearchInput) el.formulaSearchInput.value = '';
      const list = getFilteredExercises();
      if (list.length > 0) state.activeExerciseId = list[0].id;
      loadCurrentExercise();
    });
  });
}

function renderFormulaChipsAndDropdown() {
  const filtered = getFilteredExercises();
  const current = getCurrentExercise();

  if (el.categorySelect) {
    const tierExercises =
      state.activeTier === 'Sandbox'
        ? [SANDBOX_EXERCISE]
        : ALL_EXERCISES.filter((ex) => ex.tier === state.activeTier);
    const categories = ['All', ...new Set(tierExercises.map((e) => e.category))];

    el.categorySelect.innerHTML = categories
      .map(
        (c) =>
<<<<<<< HEAD
          `<option value="${c}" ${c === state.activeCategory ? 'selected' : ''}>${c === 'All' ? `All Categories (${tierExercises.length})` : c
=======
          `<option value="${c}" ${c === state.activeCategory ? 'selected' : ''}>${
            c === 'All' ? `All Categories (${tierExercises.length})` : c
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
          }</option>`
      )
      .join('');
  }

  if (el.formulaChipsContainer) {
    el.formulaChipsContainer.innerHTML = filtered
      .map((ex) => {
        const isCurrent = ex.id === current.id;
        const isDone = state.completedIds.has(ex.id);
        let cls =
          'px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-all ';
        if (isCurrent) {
          cls += 'bg-excel-600 text-white border-excel-600 shadow-xs';
        } else if (isDone) {
          cls += 'bg-emerald-50 dark:bg-emerald-950/60 text-excel-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
        } else {
          cls += 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-excel-500';
        }
        return `<button type="button" data-ex-id="${ex.id}" class="${cls}">${ex.id}${isDone ? ' ✓' : ''}</button>`;
      })
      .join('');

    el.formulaChipsContainer.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeExerciseId = btn.getAttribute('data-ex-id');
        loadCurrentExercise();
      });
    });
  }

  const curIdx = filtered.findIndex((e) => e.id === current.id);
<<<<<<< HEAD
  if (el.formulaQuickSelect) {
    el.formulaQuickSelect.innerHTML = filtered
      .map((ex) => `<option value="${ex.id}" ${ex.id === current.id ? 'selected' : ''}>${ex.id}</option>`)
      .join('');
  }
=======
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  if (el.formulaIndexCounter) {
    el.formulaIndexCounter.textContent =
      filtered.length > 0 ? `Formula ${Math.max(1, curIdx + 1)} of ${filtered.length}` : '0 of 0';
  }
  if (el.prevFormulaBtn) el.prevFormulaBtn.disabled = curIdx <= 0;
  if (el.nextFormulaBtn) el.nextFormulaBtn.disabled = curIdx === -1 || curIdx >= filtered.length - 1;
}

function renderStageSwitcher() {
  if (!el.stageSwitcherNav) return;
  const switcherWrap = el.stageSwitcherNav.closest('.space-y-1\\.5') || el.stageSwitcherNav.parentElement;
  if (state.activeTier === 'Sandbox') {
    if (switcherWrap) switcherWrap.classList.add('hidden');
    if (el.stageProgressBadge) el.stageProgressBadge.classList.add('hidden');
    return;
  }
  if (switcherWrap) switcherWrap.classList.remove('hidden');
  if (el.stageProgressBadge) el.stageProgressBadge.classList.remove('hidden');

  const ex = getCurrentExercise();
  const curStage = state.activeStage || 1;
  const stageLabels = { 1: '1: Normal', 2: '2: Medium', 3: '3: Hard' };

  if (el.stageProgressBadge) {
    el.stageProgressBadge.textContent = `Stage ${curStage} of 3`;
  }
  if (el.stageStatusText) {
    const isStageDone = state.completedStages.has(`${ex.id}_${curStage}`);
    el.stageStatusText.textContent = isStageDone ? `Stage ${curStage}: Solved ✓` : `Stage ${curStage}: ${stageLabels[curStage].split(': ')[1]}`;
  }

  [1, 2, 3].forEach((s) => {
    const btn = el[`stageBtn${s}`];
    if (!btn) return;
    const isCurrent = s === curStage;
    const isDone = state.completedStages.has(`${ex.id}_${s}`);
    const checkmark = isDone ? ' ✓' : '';

    if (isCurrent) {
<<<<<<< HEAD
      btn.className = 'py-1.5 px-2 rounded-full text-xs font-bold transition-all text-center bg-[#107c41] text-white shadow-xs';
    } else if (isDone) {
      btn.className = 'py-1.5 px-2 rounded-full text-xs font-bold transition-all text-center bg-emerald-50 dark:bg-emerald-950/60 text-excel-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:border-excel-500';
    } else {
      btn.className = 'py-1.5 px-2 rounded-full text-xs font-bold transition-all text-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700/50';
=======
      btn.className = 'py-1.5 px-2 rounded-lg text-xs font-bold transition-all text-center bg-excel-600 text-white shadow-xs';
    } else if (isDone) {
      btn.className = 'py-1.5 px-2 rounded-lg text-xs font-bold transition-all text-center bg-emerald-50 dark:bg-emerald-950/60 text-excel-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:border-excel-500';
    } else {
      btn.className = 'py-1.5 px-2 rounded-lg text-xs font-bold transition-all text-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700/50';
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
    }
    btn.textContent = `${s}: ${['Normal', 'Medium', 'Hard'][s - 1]}${checkmark}`;
  });
}

function setDifficultyStage(stageNum) {
  if (state.activeTier === 'Sandbox') return;
  state.activeStage = Math.max(1, Math.min(3, stageNum));
  loadCurrentExercise();
}

function updateProgressAndBadges() {
  const totalFormulas = ALL_EXERCISES.length;
  const doneFormulas = state.completedIds.size;
  const totalStages = totalFormulas * 3;
  const doneStages = state.completedStages.size;
  el.progressCountText.textContent = `${doneFormulas} / ${totalFormulas} Mastered (${doneStages}/${totalStages} Stages)`;
  el.progressBarFill.style.width = `${Math.round((doneStages / totalStages) * 100)}%`;
<<<<<<< HEAD
}

function getExerciseTargetLabel(ex) {
  if (ex.tier === 'Sandbox') return 'Open Grid';
  if (ex.fillRange) {
    return `Target: ${cellCoordsToA1(ex.fillRange.rMin, ex.fillRange.cMin)}:${cellCoordsToA1(ex.fillRange.rMax, ex.fillRange.cMax)}`;
  }
  return `Target: ${cellCoordsToA1(ex.target.row, ex.target.col)}`;
}

function formatExpectedOutcomeSummary(ex) {
  if (ex.expectedOutcome) return ex.expectedOutcome;
  if (ex.tier === 'Sandbox') return 'Live evaluated result in any cell';
  if (ex.expectedList && ex.fillRange) {
    return ex.expectedList.map((item) => formatDisplayValue(item)).join(', ');
  }
  if (ex.expected !== undefined && ex.expected !== null) {
    return formatDisplayValue(ex.expected);
  }
  if (ex.expectedType === 'number') return 'Valid numeric result';
  if (ex.expectedType === 'string') return 'Valid text result';
  return 'Evaluated formula result';
}

function renderProblemStatement(ex) {
  if (!el.problemStatementSection) return;
  if (el.problemTargetBadge) {
    el.problemTargetBadge.textContent = getExerciseTargetLabel(ex);
  }
  if (el.problemStatementText) {
    el.problemStatementText.innerHTML = ex.problemStatement || ex.task || '';
  }
  if (el.problemExpectedOutcome) {
    el.problemExpectedOutcome.textContent = formatExpectedOutcomeSummary(ex);
  }
=======

  const ex = getCurrentExercise();
  const curStage = state.activeStage || 1;
  const stageSolved = state.completedStages.has(`${ex.id}_${curStage}`);
  el.solvedStatusBadge.textContent = stageSolved ? `Stage ${curStage} Solved ✓` : `Stage ${curStage} In Progress`;
  el.solvedStatusBadge.className = stageSolved
    ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
    : 'text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400';
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
}

function renderStepByStepExplanation(ex) {
  if (!el.exerciseStepExplanation) return;
  const stageNum = state.activeStage || 1;
<<<<<<< HEAD
  const isStageSolved =
    state.activeTier !== 'Sandbox' && state.completedStages.has(`${ex.id}_${stageNum}`);

  if (el.stepExplanationSection) {
    el.stepExplanationSection.classList.toggle('hidden', !isStageSolved);
  }

  if (!isStageSolved) {
    if (el.stepFormulaBadge) el.stepFormulaBadge.textContent = '';
    el.exerciseStepExplanation.innerHTML = '';
    return;
  }

=======
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  const sol = ex.solution || '';
  const targetA1 = ex.target ? cellCoordsToA1(ex.target.row, ex.target.col) : 'target cell';
  const expectedVal = formatDisplayValue(ex.expected !== undefined ? ex.expected : '');

  if (el.stepFormulaBadge) {
    el.stepFormulaBadge.textContent = sol;
  }

  let steps = [];

  // Check if explicit custom steps are defined
  if (ex.steps && Array.isArray(ex.steps) && ex.steps.length > 0) {
    steps = ex.steps;
  } else if (ex.stages && ex.stages[stageNum] && ex.stages[stageNum].steps) {
    steps = ex.stages[stageNum].steps;
  } else {
    // Structural pattern analysis
    const fnId = ex.id;
<<<<<<< HEAD
    const rawPrompt = ex.problemStatement || ex.task || '';
    const cleanTask = rawPrompt.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
=======
    const cleanTask = ex.task ? ex.task.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557

    if (stageNum === 1) {
      steps = [
        {
          title: 'Step 1: Select Target & Initialize Formula',
          desc: `Click target cell <strong>${targetA1}</strong> and begin your formula with <code>${escapeHtml(sol)}</code> to execute the canonical <strong>${fnId}</strong> function.`
        },
        {
          title: 'Step 2: Parse Arguments & Cell References',
          desc: `The function reads data directly from the specified parameters: ${cleanTask.slice(0, 160)}${cleanTask.length > 160 ? '...' : ''}`
        },
        {
          title: 'Step 3: Execute Calculation & Output Value',
          desc: `The formula engine computes the operation and evaluates cell <strong>${targetA1}</strong> to <strong>${escapeHtml(expectedVal)}</strong>.`
        }
      ];
    } else if (stageNum === 2) {
      steps = [
        {
          title: 'Step 1: Two-Function Combination Architecture',
          desc: `In target cell <strong>${targetA1}</strong>, combine <strong>${fnId}</strong> with an operational helper function: <code>${escapeHtml(sol)}</code>.`
        },
        {
          title: 'Step 2: Sub-Calculation & Data Transformation',
          desc: `The helper function or inner expression evaluates first to filter, transform, or calculate intermediate values before passing results to <strong>${fnId}</strong>.`
        },
        {
          title: 'Step 3: Multi-Operation Execution & Final Net Value',
          desc: `The combined arithmetic/logical operations evaluate seamlessly to deliver the target scenario metric: <strong>${escapeHtml(expectedVal)}</strong> in cell <strong>${targetA1}</strong>.`
        }
      ];
    } else {
      steps = [
        {
          title: 'Step 1: Dynamic Multi-Function Business Architecture',
          desc: `In target cell <strong>${targetA1}</strong>, orchestrate dynamic multi-function logic using <code>${escapeHtml(sol)}</code>.`
        },
        {
          title: 'Step 2: Dynamic Parameter & Coordinate Resolution',
          desc: `Inner functions dynamically resolve row offsets, lookup indices, or criteria arrays directly from the live spreadsheet layout.`
        },
        {
          title: 'Step 3: Core Scenario Engine Processing',
          desc: `<strong>${fnId}</strong> processes the dynamically resolved parameters across the spreadsheet data array.`
        },
        {
          title: 'Step 4: Live Business Result & Validation',
          desc: `The multi-stage calculation pipeline evaluates cell <strong>${targetA1}</strong> to the verified business output: <strong>${escapeHtml(expectedVal)}</strong>.`
        }
      ];
    }

    // High-precision custom step templates for core business formulas
    if (fnId === 'SUM') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Target Cell Selection', desc: `Select cell <strong>F7</strong> to place the total revenue summary.` },
          { title: 'Step 2: Range Reference', desc: `Enter <code>=SUM(F2:F6)</code>. The range <strong>F2:F6</strong> targets the 5 revenue numbers: <code>2,000</code>, <code>7,500</code>, <code>6,000</code>, <code>7,500</code>, and <code>3,000</code>.` },
          { title: 'Step 3: Arithmetic Summation', desc: `The engine sums the numbers: <code>2,000 + 7,500 + 6,000 + 7,500 + 3,000 = 26,000</code>.` },
          { title: 'Step 4: Final Output', desc: `Cell <strong>F7</strong> outputs <strong>26,000</strong>.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Gross Revenue Sum', desc: `The first term <code>SUM(D2:D6)</code> calculates total gross orders: <code>26,000</code>.` },
          { title: 'Step 2: Returns Deduction Sum', desc: `The second term <code>SUM(E2:E6)</code> sums return deductions (150 + 500 + 200 + 300 + 100): <code>1,250</code>.` },
          { title: 'Step 3: Net Revenue Subtraction', desc: `The subtraction operator <code>-</code> subtracts returns from gross revenue: <code>26,000 - 1,250 = 24,750</code>.` },
          { title: 'Step 4: Final Net Rollup', desc: `Cell <strong>F7</strong> outputs the net business total: <strong>24,750</strong>.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Dynamic Row Counter (COUNTA)', desc: `<code>COUNTA(B2:B7)</code> counts the 6 recorded months (Jan-Jun) &rarr; 6. Subtracting 2 yields a row offset of <strong>4</strong>.` },
          { title: 'Step 2: Dynamic Range Construction (OFFSET)', desc: `<code>OFFSET(B1, 4, 0, 3, 1)</code> anchors at <strong>B1</strong>, shifts down 4 rows to <strong>B5</strong> (Apr), spanning 3 rows high and 1 column wide &rarr; selects <strong>B5:B7</strong> (Apr, May, Jun).` },
          { title: 'Step 3: Extract Trailing 3-Month Sales', desc: `The dynamic range holds April (<code>20,000</code>), May (<code>22,000</code>), and June (<code>24,000</code>).` },
          { title: 'Step 4: Execute SUM & Final Output', desc: `<code>=SUM(B5:B7)</code> calculates <code>20,000 + 22,000 + 24,000 = 66,000</code> in cell <strong>E2</strong>.` }
        ];
      }
    } else if (fnId === 'VLOOKUP') {
      if (stageNum === 1) {
        steps = [
<<<<<<< HEAD
          { title: 'Step 1: Lookup Search Key', desc: `Select cell <strong>G2</strong>. <strong>F2</strong> holds the Emp ID to search in the employee directory.` },
          { title: 'Step 2: Table Array & Column Index', desc: `Table <code>$A$2:$D$6</code> holds Emp ID, Name, Department, and Salary. Index <code>4</code> returns Column 4 (Salary).` },
          { title: 'Step 3: Exact Match Mode & Fill', desc: `<code>FALSE</code> guarantees exact matching. Drag down through <strong>G4</strong> to populate all salaries.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Lookup Unit Rate', desc: `<code>VLOOKUP(B2, $B$10:$D$14, 2, FALSE)</code> looks up Product Name in column 1 of <code>$B$10:$D$14</code> and returns Column 2 (Unit Price).` },
          { title: 'Step 2: Multiply by Quantity', desc: `Multiplies the retrieved rate by quantity ordered in column C: <code>* C2</code>.` },
          { title: 'Step 3: Auto-Fill Order Total', desc: `Drag-fill the formula down through <strong>D4</strong> to calculate total line item billing.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Order Valuation Lookup', desc: `<code>VLOOKUP(B2, $B$11:$D$15, 2, FALSE) * C2</code> calculates the order subtotal for recognized products.` },
          { title: 'Step 2: Error Shielding with IFNA', desc: `Wrap in <code>IFNA(..., 0)</code> to catch uncatalogued products like <em>Custom Integration</em> without raising an <code>#N/A</code> error.` },
          { title: 'Step 3: Clean Audit Output', desc: `Valid items output their total amount; missing items safely evaluate to <strong>0</strong> across <strong>D2:D5</strong>.` }
=======
          { title: 'Step 1: Lookup Search Key', desc: `Select cell <strong>D2</strong>. <strong>B2</strong> is the lookup SKU/product to search in the catalog.` },
          { title: 'Step 2: Table Array & Column Index', desc: `Table <code>$A$10:$D$14</code> holds the catalog. Index <code>3</code> directs the lookup to return Column 3 (Unit Price).` },
          { title: 'Step 3: Exact Match Mode', desc: `<code>FALSE</code> guarantees exact matching, returning the exact mapped unit price from the table.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Lookup Unit Rate', desc: `<code>VLOOKUP(B2, $A$10:$D$14, 3, FALSE)</code> looks up the item price from the rate card.` },
          { title: 'Step 2: Multiply by Quantity', desc: `Multiplies the retrieved rate by quantity ordered in column C: <code>* C2</code>.` },
          { title: 'Step 3: Auto-Fill Order Total', desc: `Drag-fill the formula down across all order lines to calculate total line item billing.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Order Valuation Lookup', desc: `<code>VLOOKUP(B2, $A$10:$D$14, 3, FALSE) * C2</code> calculates the order subtotal for recognized SKUs.` },
          { title: 'Step 2: Error Shielding with IFNA', desc: `Wrap in <code>IFNA(..., 0)</code> to catch missing, decommissioned, or unrecognized SKUs without raising an <code>#N/A</code> error.` },
          { title: 'Step 3: Clean Audit Output', desc: `Valid items output their total amount; missing items safely evaluate to <strong>0</strong>.` }
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
        ];
      }
    } else if (fnId === 'IF') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Logical Condition Test', desc: `Tests the logical expression to determine whether it evaluates to TRUE or FALSE.` },
          { title: 'Step 2: Value if TRUE Execution', desc: `If the condition is met, the formula outputs the first branch value.` },
          { title: 'Step 3: Value if FALSE Execution', desc: `If the condition fails, the formula outputs the alternative fallback value.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Performance Target Comparison', desc: `Compares actual sales against target quota: <code>C2 > B2</code>.` },
          { title: 'Step 2: Calculate Commission Bonus', desc: `If quota is exceeded, calculates a 10% bonus on actual sales: <code>C2 * 0.10</code>.` },
          { title: 'Step 3: Zero Out Non-Achievers', desc: `If target is not met, the FALSE branch outputs <strong>0</strong>.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Dual-Criteria Underwriting (AND)', desc: `<code>AND(B2>=720, C2<0.35)</code> tests both Credit Score &ge; 720 AND Debt-to-Income &lt; 35%.` },
          { title: 'Step 2: Boolean Intersection Evaluation', desc: `Both conditions must be TRUE simultaneously for <code>AND</code> to return TRUE.` },
          { title: 'Step 3: Underwriting Decision Routing', desc: `Outputs <strong>"Approved"</strong> when both requirements pass, otherwise routes to <strong>"Review"</strong>.` }
        ];
      }
    } else if (fnId === 'FILTER') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Source Data Array', desc: `<code>A2:C6</code> specifies the data table rows and columns to filter.` },
          { title: 'Step 2: Filter Condition', desc: `<code>F2:F6 >= 6000</code> builds a boolean mask checking each row for revenue &ge; 6,000.` },
          { title: 'Step 3: Dynamic Array Spill', desc: `The engine spills all qualifying rows dynamically into the target cells.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Data & Criteria Definition', desc: `Selects source range <code>A2:C6</code> and condition <code>F2:F6 >= 6000</code>.` },
          { title: 'Step 2: Empty Result Shield', desc: `Passes <code>"No Matches"</code> as the 3rd argument to prevent <code>#CALC!</code> errors when no records match.` },
          { title: 'Step 3: Live Filter Execution', desc: `Outputs matching rows, or displays <strong>"No Matches"</strong> if no row meets the threshold.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Multi-Condition Array Multiplication', desc: `<code>(G2:G6="Paid") * (F2:F6>=6000)</code> multiplies two boolean masks, enforcing a logical AND.` },
          { title: 'Step 2: Row-by-Row Mask Evaluation', desc: `A row is retained only when Status is <code>"Paid"</code> (1) AND Revenue is &ge; 6,000 (1) &rarr; 1 &times; 1 = 1.` },
          { title: 'Step 3: Filtered Record Spill', desc: `Spills all high-value paid records (<code>ORD-02</code>, <code>ORD-04</code>), or outputs <strong>"No Matches"</strong>.` }
        ];
      }
    } else if (fnId === 'INDIRECT') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Read Pointer Cell', desc: `Cell <strong>B2</strong> contains text coordinate <code>"F2"</code>.` },
          { title: 'Step 2: Dereference Address', desc: `<code>=INDIRECT(B2)</code> converts text coordinate <code>"F2"</code> into an active Excel cell reference.` },
          { title: 'Step 3: Fetch Target Value', desc: `Retrieves the value located in cell <strong>F2</strong> (<code>2,000</code>).` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Read Dynamic Range String', desc: `Cell <strong>B2</strong> contains range text <code>"F2:F6"</code>.` },
          { title: 'Step 2: Resolve Range Pointer', desc: `<code>INDIRECT(B2)</code> resolves the string into live reference range <strong>F2:F6</strong>.` },
          { title: 'Step 3: Calculate Aggregate Sum', desc: `<code>=SUM(F2:F6)</code> sums the resolved range to return <strong>26,000</strong>.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Locate Order Row with MATCH', desc: `<code>MATCH("ORD-03", A1:A6, 0)</code> finds order <code>ORD-03</code> at row <strong>4</strong>.` },
          { title: 'Step 2: Generate Cell Coordinate with ADDRESS', desc: `<code>ADDRESS(4, 6)</code> converts row 4 and column 6 (Revenue) into text address <code>"$F$4"</code>.` },
          { title: 'Step 3: Dereference with INDIRECT', desc: `<code>INDIRECT("$F$4")</code> fetches the Revenue value stored in cell <strong>F4</strong> (<code>6,000</code>).` }
        ];
      }
    }
  }

  el.exerciseStepExplanation.innerHTML = steps
    .map((st, i) => `
      <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <span class="flex items-center justify-center w-5 h-5 rounded-full bg-excel-600 text-white font-bold text-[10px] shrink-0 mt-0.5">
          ${i + 1}
        </span>
        <div class="space-y-0.5 min-w-0 flex-1">
          <div class="font-bold text-slate-800 dark:text-slate-100 text-xs">${st.title}</div>
          <div class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">${st.desc}</div>
        </div>
      </div>
    `)
    .join('');
}

function loadCurrentExercise() {
  state.isCustomWorkbookMode = false;
  state.customWorkbook = null;
  state.clipboardRange = null;
  state.undoStack = [];
  state.redoStack = [];
  el.uploadedSheetTabsBar.classList.add('hidden');
  hideFeedback();

  el.solutionRevealBox.classList.add('hidden');
  el.revealSolutionLabel.textContent = 'Reveal Answer Formula';

  renderTierTabs();
  renderFormulaChipsAndDropdown();
  renderStageSwitcher();
  updateProgressAndBadges();

  const ex = getCurrentExercise();
<<<<<<< HEAD
  if (ex && ex.tier !== 'Sandbox') {
    state.lastVisited = { tier: state.activeTier, exerciseId: ex.id, stage: state.activeStage || 1 };
    savePersistedProgress();
  }
  el.tierPillBadge.textContent = ex.tier.toUpperCase();
=======
  el.tierPillBadge.textContent = ex.tier.toUpperCase();
  el.categoryPillBadge.textContent = ex.category;
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  el.exerciseHeading.textContent = ex.id;
  el.exerciseExplanation.textContent = ex.explanation;
  el.exerciseSyntaxCode.textContent = ex.syntax;
  el.exerciseExampleCode.textContent = ex.example;
<<<<<<< HEAD
  el.solutionFormulaText.textContent = ex.solution;
  el.workbookTitleBadge.textContent = `${ex.tier}_${ex.id}_Stage${state.activeStage || 1}.xlsx`;

  renderProblemStatement(ex);
=======
  el.targetCellBadge.textContent =
    ex.tier === 'Sandbox'
      ? 'Open Grid'
      : ex.fillRange
      ? `Target: ${cellCoordsToA1(ex.fillRange.rMin, ex.fillRange.cMin)}:${cellCoordsToA1(ex.fillRange.rMax, ex.fillRange.cMax)}`
      : `Target: ${cellCoordsToA1(ex.target.row, ex.target.col)}`;
  el.exerciseTaskHtml.innerHTML = ex.task;
  el.solutionFormulaText.textContent = ex.solution;
  el.workbookTitleBadge.textContent = `${ex.tier}_${ex.id}_Stage${state.activeStage || 1}.xlsx`;

>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  renderStepByStepExplanation(ex);

  // Prepare clean dataset and ensure target cell / fill column is empty
  const exerciseGrid = cloneGridMatrix(ex.grid);
  if (ex.fillRange) {
    for (let r = ex.fillRange.rMin; r <= ex.fillRange.rMax; r++) {
      for (let c = ex.fillRange.cMin; c <= ex.fillRange.cMax; c++) {
        while (exerciseGrid.length <= r) exerciseGrid.push([]);
        while (exerciseGrid[r].length <= c) exerciseGrid[r].push('');
        exerciseGrid[r][c] = '';
      }
    }
  } else if (ex.target) {
    while (exerciseGrid.length <= ex.target.row) exerciseGrid.push([]);
    while (exerciseGrid[ex.target.row].length <= ex.target.col) exerciseGrid[ex.target.row].push('');
    exerciseGrid[ex.target.row][ex.target.col] = '';
  }

  initHyperFormulaWithData(exerciseGrid);
  setSingleCellSelection(ex.target.row, ex.target.col);
  renderSpreadsheetGrid();
  lucide.createIcons();
}

