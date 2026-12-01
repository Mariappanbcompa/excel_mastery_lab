// =========================================================================
// 9. EXERCISE VALIDATION, FEEDBACK & .XLSX UPLOAD
// =========================================================================
let toastAutoHideTimer = null;

function showFeedback(type, htmlMessage, options = {}) {
  el.feedbackBanner.classList.remove(
    'hidden',
    'bg-emerald-50', 'border-emerald-300', 'text-emerald-900',
    'dark:bg-emerald-950/50', 'dark:border-emerald-800', 'dark:text-emerald-200',
    'bg-rose-50', 'border-rose-300', 'text-rose-900',
    'dark:bg-rose-950/50', 'dark:border-rose-800', 'dark:text-rose-200',
    'bg-sky-50', 'border-sky-300', 'text-sky-900',
    'dark:bg-sky-950/50', 'dark:border-sky-800', 'dark:text-sky-200'
  );

  if (type === 'success') {
    el.feedbackBanner.classList.add(
      'bg-emerald-50', 'border-emerald-300', 'text-emerald-900',
      'dark:bg-emerald-950/50', 'dark:border-emerald-800', 'dark:text-emerald-200'
    );
    el.feedbackIcon.setAttribute('data-lucide', 'check-circle-2');
  } else if (type === 'error') {
    el.feedbackBanner.classList.add(
      'bg-rose-50', 'border-rose-300', 'text-rose-900',
      'dark:bg-rose-950/50', 'dark:border-rose-800', 'dark:text-rose-200'
    );
    el.feedbackIcon.setAttribute('data-lucide', 'alert-circle');
  } else {
    el.feedbackBanner.classList.add(
      'bg-sky-50', 'border-sky-300', 'text-sky-900',
      'dark:bg-sky-950/50', 'dark:border-sky-800', 'dark:text-sky-200'
    );
    el.feedbackIcon.setAttribute('data-lucide', 'info');
  }

  el.feedbackText.innerHTML = htmlMessage;

  // Also display prominent floating toast pop-up so user immediately sees the result
  if (options.showPopup) {
    if (toastAutoHideTimer) clearTimeout(toastAutoHideTimer);
    el.resultToastPopup.className =
      'fixed bottom-6 right-6 z-50 w-96 max-w-[92vw] rounded-2xl shadow-2xl border p-4 transition-all duration-200 backdrop-blur-md';
    el.resultToastIconWrap.className =
      'w-9 h-9 rounded-xl flex items-center justify-center shrink-0';

    if (type === 'success') {
      el.resultToastPopup.classList.add(
        'bg-white/95', 'border-emerald-400', 'text-slate-900',
        'dark:bg-slate-900/95', 'dark:border-emerald-500/70', 'dark:text-slate-100'
      );
      el.resultToastIconWrap.classList.add('bg-emerald-100', 'text-emerald-700', 'dark:bg-emerald-950', 'dark:text-emerald-400');
      el.resultToastIcon.setAttribute('data-lucide', 'check-circle-2');
      el.resultToastTitle.textContent = 'Correct Answer!';
      el.resultToastTitle.className = 'text-sm font-extrabold text-emerald-700 dark:text-emerald-400';
      el.resultToastActions.classList.remove('hidden');

      const curStage = state.activeStage || 1;
      if (curStage < 3) {
        if (el.toastNextStageBtn) {
          el.toastNextStageBtn.classList.remove('hidden');
          el.toastNextStageBtn.innerHTML = `Next Stage (${curStage + 1}) &rarr;`;
        }
        if (el.toastNextFormulaBtn) {
          el.toastNextFormulaBtn.classList.add('hidden');
        }
      } else {
        if (el.toastNextStageBtn) {
          el.toastNextStageBtn.classList.add('hidden');
        }
        if (el.toastNextFormulaBtn) {
          el.toastNextFormulaBtn.classList.remove('hidden');
          el.toastNextFormulaBtn.innerHTML = `Next Formula &rarr;`;
        }
      }
    } else if (type === 'error') {
      el.resultToastPopup.classList.add(
        'bg-white/95', 'border-rose-400', 'text-slate-900',
        'dark:bg-slate-900/95', 'dark:border-rose-500/70', 'dark:text-slate-100'
      );
      el.resultToastIconWrap.classList.add('bg-rose-100', 'text-rose-700', 'dark:bg-rose-950', 'dark:text-rose-400');
      el.resultToastIcon.setAttribute('data-lucide', 'x-circle');
      el.resultToastTitle.textContent = 'Incorrect — Try Again';
      el.resultToastTitle.className = 'text-sm font-extrabold text-rose-700 dark:text-rose-400';
      el.resultToastActions.classList.add('hidden');
    } else {
      el.resultToastPopup.classList.add(
        'bg-white/95', 'border-sky-400', 'text-slate-900',
        'dark:bg-slate-900/95', 'dark:border-sky-500/70', 'dark:text-slate-100'
      );
      el.resultToastIconWrap.classList.add('bg-sky-100', 'text-sky-700', 'dark:bg-sky-950', 'dark:text-sky-400');
      el.resultToastIcon.setAttribute('data-lucide', 'info');
      el.resultToastTitle.textContent = 'Check Details';
      el.resultToastTitle.className = 'text-sm font-extrabold text-sky-700 dark:text-sky-400';
      el.resultToastActions.classList.add('hidden');
    }

    el.resultToastBody.innerHTML = htmlMessage;
    el.resultToastPopup.classList.remove('hidden');

    toastAutoHideTimer = setTimeout(() => {
      el.resultToastPopup.classList.add('hidden');
    }, 7000);
  }

  lucide.createIcons();
}

function hideFeedback() {
  el.feedbackBanner.classList.add('hidden');
  if (el.resultToastPopup) el.resultToastPopup.classList.add('hidden');
}

function checkCurrentExerciseAnswer() {
  if (state.editingCell || state.isEditingFormulaBar) {
    commitCellEdit(false);
  }

  const ex = getCurrentExercise();
  if (state.activeTier === 'Sandbox' || state.isCustomWorkbookMode) {
    const val = getEvaluatedCellValue(state.selectedCell.row, state.selectedCell.col);
    const raw = getRawCellFormula(state.selectedCell.row, state.selectedCell.col);
    showFeedback(
      'info',
      `Active cell <strong>${cellCoordsToA1(state.selectedCell.row, state.selectedCell.col)}</strong> contains <code>${escapeHtml(raw || '(empty)')}</code> &rarr; evaluated result: <strong>${escapeHtml(formatDisplayValue(val))}</strong>.`,
      { showPopup: true }
    );
    return;
  }

  const { row, col } = ex.target;
  const targetA1 = cellCoordsToA1(row, col);
  const userFormula = String(getRawCellFormula(row, col) || '').trim();
  const evalVal = getEvaluatedCellValue(row, col);

  if (!userFormula) {
    setSingleCellSelection(row, col);
    renderSpreadsheetGrid();
    showFeedback('error', `Cell <strong>${targetA1}</strong> is empty. Type a formula starting with <code>=</code> in <strong>${targetA1}</strong>.`, { showPopup: true });
    return;
  }

  if (!userFormula.startsWith('=')) {
    showFeedback('error', `Please enter a dynamic Excel formula starting with <code>=</code> in <strong>${targetA1}</strong> instead of hardcoding a value.`, { showPopup: true });
    return;
  }

  if (typeof evalVal === 'object' && evalVal.value) {
    showFeedback('error', `Your formula returned an Excel error: <code>${evalVal.value}</code>.`, { showPopup: true });
    return;
  }

  // Check that the expected function name was used
  const upperFormula = userFormula.toUpperCase();
  const aliasMap = {
    TEXTSPLIT: ['TEXTSPLIT', 'TEXTTOSPLIT'],
    NETWORKDAYS: ['NETWORKDAYS', 'NETWORKINGDAYS'],
    MINIFS: ['MINIFS', 'MINIF']
  };
  const acceptedNames = aliasMap[ex.id] || [ex.id];
  if (!acceptedNames.some((fn) => upperFormula.includes(fn))) {
    showFeedback('error', `Your formula evaluated to <strong>${formatDisplayValue(evalVal)}</strong>, but this lesson specifically practices the <strong>${ex.id}</strong> function.`, { showPopup: true });
    return;
  }

  let passed = false;
  if (ex.expectedList && ex.fillRange) {
    let allRowsMatch = true;
    let missingFillRow = -1;
    for (let r = ex.fillRange.rMin; r <= ex.fillRange.rMax; r++) {
      const idx = r - ex.fillRange.rMin;
      const cellVal = getEvaluatedCellValue(r, ex.fillRange.cMin);
      const cellRaw = getRawCellFormula(r, ex.fillRange.cMin);
      if (cellRaw === '' || cellVal === '') {
        allRowsMatch = false;
        missingFillRow = r;
        break;
      }
      const expItem = ex.expectedList[idx];
      if (typeof expItem === 'number' && typeof cellVal === 'number') {
        if (Math.abs(cellVal - expItem) >= 0.05) { allRowsMatch = false; break; }
      } else if (String(cellVal).trim().toLowerCase() !== String(expItem).trim().toLowerCase()) {
        allRowsMatch = false;
        break;
      }
    }
    if (!allRowsMatch && missingFillRow !== -1) {
      const endA1 = cellCoordsToA1(ex.fillRange.rMax, ex.fillRange.cMax);
      showFeedback(
        'info',
        `Great formula in <strong>${targetA1}</strong>! Now drag the green bottom-right corner handle down to <strong>${endA1}</strong> so every row is calculated.`,
        { showPopup: true }
      );
      return;
    }
    passed = allRowsMatch;
  } else if (ex.expectedType === 'number' && ex.fillRange) {
    let allNumbersFilled = true;
    let missingFillRow = -1;
    for (let r = ex.fillRange.rMin; r <= ex.fillRange.rMax; r++) {
      const cellVal = getEvaluatedCellValue(r, ex.fillRange.cMin);
      const cellRaw = getRawCellFormula(r, ex.fillRange.cMin);
      if (cellRaw === '' || cellVal === '') {
        allNumbersFilled = false;
        missingFillRow = r;
        break;
      }
      if (typeof cellVal !== 'number' || isNaN(cellVal)) {
        allNumbersFilled = false;
        break;
      }
    }
    if (!allNumbersFilled && missingFillRow !== -1) {
      const endA1 = cellCoordsToA1(ex.fillRange.rMax, ex.fillRange.cMax);
      showFeedback(
        'info',
        `Great formula in <strong>${targetA1}</strong>! Now drag the green bottom-right corner handle down to <strong>${endA1}</strong> so every row is calculated.`,
        { showPopup: true }
      );
      return;
    }
    passed = allNumbersFilled;
  } else if (ex.expectedType === 'number') {
    passed = typeof evalVal === 'number' && !isNaN(evalVal);
<<<<<<< HEAD
  } else if (ex.expectedType === 'string') {
    passed = typeof evalVal === 'string' && evalVal.trim().length > 0;
=======
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  } else if (typeof ex.expected === 'number' && typeof evalVal === 'number') {
    passed = Math.abs(evalVal - ex.expected) < 0.05;
  } else {
    passed = String(evalVal).trim().toLowerCase() === String(ex.expected).trim().toLowerCase();
  }

  if (passed) {
    const curStage = state.activeStage || 1;
<<<<<<< HEAD
    const stageKey = `${ex.id}_${curStage}`;
    if (!state.completedStages.has(stageKey)) {
      state.completionHistory.push({
        key: stageKey,
        formulaId: ex.id,
        stage: curStage,
        tier: ex.tier,
        timestamp: new Date().toISOString()
      });
    }
    state.completedStages.add(stageKey);
    if ([1, 2, 3].every((s) => state.completedStages.has(`${ex.id}_${s}`))) {
      state.completedIds.add(ex.id);
    }
    savePersistedProgress();
    updateProgressAndBadges();
    renderStageSwitcher();
    renderFormulaChipsAndDropdown();
    renderStepByStepExplanation(ex);
=======
    state.completedStages.add(`${ex.id}_${curStage}`);
    if ([1, 2, 3].every((s) => state.completedStages.has(`${ex.id}_${s}`))) {
      state.completedIds.add(ex.id);
    }
    updateProgressAndBadges();
    renderStageSwitcher();
    renderFormulaChipsAndDropdown();
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
    const rangeNote = ex.fillRange
      ? ` and filled down through <strong>${cellCoordsToA1(ex.fillRange.rMax, ex.fillRange.cMax)}</strong>`
      : '';
    const stageFeedback =
      curStage < 3
        ? `<div class="mt-1.5 text-emerald-800 dark:text-emerald-300 font-bold">Stage ${curStage} Completed! Click below to advance to Stage ${curStage + 1}.</div>`
        : `<div class="mt-1.5 text-emerald-800 dark:text-emerald-300 font-bold">All 3 Stages Mastered for ${ex.id}! Outstanding!</div>`;
    showFeedback(
      'success',
      `<code>${escapeHtml(userFormula)}</code> in <strong>${targetA1}</strong>${rangeNote} evaluated accurately!${stageFeedback}`,
      { showPopup: true }
    );
  } else {
<<<<<<< HEAD
    const curStage = state.activeStage || 1;
    state.weakSpots.add(`${ex.id}_${curStage}`);
    savePersistedProgress();
=======
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
    showFeedback(
      'error',
      `Not quite — your formula evaluated to <strong>${escapeHtml(formatDisplayValue(evalVal))}</strong>, whereas the expected answer for <strong>${targetA1}</strong> is <strong>${escapeHtml(formatDisplayValue(ex.expected))}</strong>.`,
      { showPopup: true }
    );
  }
}

function handleExcelFileUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const wb = XLSX.read(data, { type: 'array' });
      state.customWorkbook = wb;
      state.customSheetNames = wb.SheetNames;
      state.isCustomWorkbookMode = true;
      el.workbookTitleBadge.textContent = file.name;
      loadUploadedSheet(wb.SheetNames[0]);
    } catch (err) {
      showFeedback('error', `Could not read workbook: ${escapeHtml(err.message)}`);
    }
  };
  reader.readAsArrayBuffer(file);
}

function loadUploadedSheet(sheetName) {
  state.activeCustomSheet = sheetName;
  const ws = state.customWorkbook.Sheets[sheetName];
  const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
  const normalized = aoa.length > 0 ? aoa : [['', '', '', '']];
  initHyperFormulaWithData(normalized);
  setSingleCellSelection(0, 0);
  renderSpreadsheetGrid();

  el.uploadedSheetTabsBar.classList.remove('hidden');
  el.uploadedSheetTabsBar.innerHTML = state.customSheetNames
    .map((name) => {
      const active = name === sheetName;
      const cls = active
        ? 'bg-excel-600 text-white font-bold'
        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';
      return `<button type="button" data-sheet="${escapeHtml(name)}" class="px-2.5 py-1 rounded-lg text-[11px] transition-colors whitespace-nowrap ${cls}">${escapeHtml(name)}</button>`;
    })
    .join('');

  el.uploadedSheetTabsBar.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => loadUploadedSheet(btn.getAttribute('data-sheet')));
  });

  showFeedback('info', `Loaded worksheet <strong>${escapeHtml(sheetName)}</strong> into the live formula engine.`);
}

