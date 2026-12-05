// =========================================================================
// 11. GLOBAL & TOOLBAR EVENT LISTENERS
// =========================================================================
function bindEvents() {

  if (el.navHomeBtn) el.navHomeBtn.addEventListener('click', () => setActiveView('home'));
  if (el.navLabBtn) el.navLabBtn.addEventListener('click', () => setActiveView('lab'));
  if (el.navHistoryBtn) el.navHistoryBtn.addEventListener('click', () => setActiveView('history'));
  if (el.featureCardLabBtn) el.featureCardLabBtn.addEventListener('click', () => setActiveView('lab'));
  if (el.featureCardPracticeBtn) el.featureCardPracticeBtn.addEventListener('click', () => setActiveView('lab'));
  if (el.featureCardHistoryBtn) el.featureCardHistoryBtn.addEventListener('click', () => setActiveView('history'));
  if (el.startLabBtn) {
    el.startLabBtn.addEventListener('click', () => {
      if (state.lastVisited && state.lastVisited.exerciseId) {
        state.activeTier = state.lastVisited.tier || 'Basic';
        state.activeExerciseId = state.lastVisited.exerciseId;
        state.activeStage = state.lastVisited.stage || 1;
        loadCurrentExercise();
      }
      setActiveView('lab');
    });
  }
  const jumpToFormulaExercise = (exObj, switchToLab = false) => {
    if (!exObj) return;
    state.activeTier = exObj.tier;
    state.activeCategory = 'All';
    state.searchQuery = '';
    state.activeExerciseId = exObj.id;
    state.activeStage = 1;
    loadCurrentExercise();
    if (switchToLab) setActiveView('lab');
  };

  const attachFormulaSuggest = ({ inputEl, popupEl, onSelect, getPriorityTier }) => {
    if (!inputEl || !popupEl) return;
    let matches = [];
    let activeIdx = -1;

    const closePopup = () => {
      popupEl.classList.add('hidden');
      matches = [];
      activeIdx = -1;
    };

    const renderPopup = () => {
      if (matches.length === 0) {
        closePopup();
        return;
      }
      popupEl.innerHTML = matches.map((ex, idx) => {
        const isActive = idx === activeIdx;
        const rowCls = isActive
          ? 'bg-emerald-50 dark:bg-emerald-950/70'
          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60';
        return `
          <button type="button" data-suggest-idx="${idx}" class="w-full px-3 py-2 text-left flex items-center justify-between gap-2 transition-colors ${rowCls}">
            <div class="min-w-0">
              <div class="font-mono text-xs font-bold text-slate-900 dark:text-white">${escapeHtml(ex.id)}</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(ex.explanation || '')}</div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-[#0b5c30] dark:bg-emerald-950 dark:text-emerald-300 shrink-0">${escapeHtml(ex.tier)}</span>
          </button>
        `;
      }).join('');
      popupEl.classList.remove('hidden');

      popupEl.querySelectorAll('button[data-suggest-idx]').forEach((btn) => {
        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          const chosen = matches[Number(btn.getAttribute('data-suggest-idx'))];
          if (chosen) {
            closePopup();
            inputEl.value = '';
            onSelect(chosen);
          }
        });
      });
    };

    const updateMatches = () => {
      const q = inputEl.value.trim().toLowerCase();
      if (!q) {
        closePopup();
        return;
      }
      const priorityTier = getPriorityTier ? getPriorityTier() : null;
      const scored = ALL_EXERCISES
        .filter((ex) =>
          ex.id.toLowerCase().includes(q) ||
          ex.category.toLowerCase().includes(q) ||
          ex.explanation.toLowerCase().includes(q)
        )
        .sort((a, b) => {
          const aExact = a.id.toLowerCase() === q ? 0 : 1;
          const bExact = b.id.toLowerCase() === q ? 0 : 1;
          if (aExact !== bExact) return aExact - bExact;
          const aStart = a.id.toLowerCase().startsWith(q) ? 0 : 1;
          const bStart = b.id.toLowerCase().startsWith(q) ? 0 : 1;
          if (aStart !== bStart) return aStart - bStart;
          if (priorityTier) {
            const aTier = a.tier === priorityTier ? 0 : 1;
            const bTier = b.tier === priorityTier ? 0 : 1;
            if (aTier !== bTier) return aTier - bTier;
          }
          return a.id.localeCompare(b.id);
        });
      matches = scored.slice(0, 8);
      activeIdx = matches.length > 0 ? 0 : -1;
      renderPopup();
    };

    inputEl.addEventListener('input', updateMatches);
    inputEl.addEventListener('focus', updateMatches);
    inputEl.addEventListener('blur', () => setTimeout(closePopup, 120));
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && matches.length > 0) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % matches.length;
        renderPopup();
      } else if (e.key === 'ArrowUp' && matches.length > 0) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + matches.length) % matches.length;
        renderPopup();
      } else if (e.key === 'Escape') {
        closePopup();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = matches[activeIdx >= 0 ? activeIdx : 0];
        if (chosen) {
          closePopup();
          inputEl.value = '';
          onSelect(chosen);
        }
      }
    });
  };

  if (el.homeFormulaSearchInput) {
    attachFormulaSuggest({
      inputEl: el.homeFormulaSearchInput,
      popupEl: el.homeSearchSuggestions,
      onSelect: (chosen) => jumpToFormulaExercise(chosen, true)
    });
  }
  if (el.homeFormulaJumpBtn && el.homeFormulaSearchInput) {
    el.homeFormulaJumpBtn.addEventListener('click', () => {
      const q = el.homeFormulaSearchInput.value.trim().toLowerCase();
      if (!q) return;
      const match =
        ALL_EXERCISES.find((e) => e.id.toLowerCase() === q) ||
        ALL_EXERCISES.find((e) => e.id.toLowerCase().startsWith(q)) ||
        ALL_EXERCISES.find((e) => e.id.toLowerCase().includes(q));
      if (match) {
        if (el.homeSearchSuggestions) el.homeSearchSuggestions.classList.add('hidden');
        el.homeFormulaSearchInput.value = '';
        jumpToFormulaExercise(match, true);
      }
    });
  }
  if (el.openHistoryFromHomeBtn) el.openHistoryFromHomeBtn.addEventListener('click', () => setActiveView('history'));
  if (el.historyTierFilter) {
    el.historyTierFilter.addEventListener('change', (e) => {
      state.historyTierFilter = e.target.value;
      renderHistoryView();
    });
  }
  if (el.historySearchInput) {
    el.historySearchInput.addEventListener('input', (e) => {
      state.historySearchQuery = e.target.value;
      renderHistoryView();
    });
  }
  if (el.formulaQuickSelect) {
    el.formulaQuickSelect.addEventListener('change', (e) => {
      state.activeExerciseId = e.target.value;
      state.activeStage = 1;
      loadCurrentExercise();
    });
  }
  if (el.clearHistoryBtn) {
    el.clearHistoryBtn.addEventListener('click', () => {
      clearPersistedProgress();
      updateProgressAndBadges();
      renderStageSwitcher();
      renderFormulaChipsAndDropdown();
      renderStepByStepExplanation(getCurrentExercise());
      renderHistoryView();
      renderFrontPage();
    });
  }

  el.themeToggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });

  if (el.formulaSearchInput) {
    attachFormulaSuggest({
      inputEl: el.formulaSearchInput,
      popupEl: el.labSearchSuggestions,
      getPriorityTier: () => state.activeTier,
      onSelect: (chosen) => jumpToFormulaExercise(chosen, false)
    });
  }

  if (el.categorySelect) {
    el.categorySelect.addEventListener('change', (e) => {
      state.activeCategory = e.target.value;
      const filtered = getFilteredExercises();
      if (filtered.length > 0) {
        state.activeExerciseId = filtered[0].id;
        loadCurrentExercise();
      } else {
        renderFormulaChipsAndDropdown();
      }
    });
  }

  el.prevFormulaBtn.addEventListener('click', () => {
    const filtered = getFilteredExercises();
    const idx = filtered.findIndex((e) => e.id === state.activeExerciseId);
    if (idx > 0) {
      state.activeExerciseId = filtered[idx - 1].id;
      state.activeStage = 1;
      loadCurrentExercise();
    }
  });

  el.nextFormulaBtn.addEventListener('click', () => {
    const filtered = getFilteredExercises();
    const idx = filtered.findIndex((e) => e.id === state.activeExerciseId);
    if (idx !== -1 && idx < filtered.length - 1) {
      state.activeExerciseId = filtered[idx + 1].id;
      state.activeStage = 1;
      loadCurrentExercise();
    }
  });

  el.revealSolutionBtn.addEventListener('click', () => {
    const isHidden = el.solutionRevealBox.classList.toggle('hidden');
    el.revealSolutionLabel.textContent = isHidden ? 'Reveal Answer Formula' : 'Hide Answer Formula';
  });

  el.copySolutionBtn.addEventListener('click', () => {
    const text = el.solutionFormulaText.textContent;
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showFeedback('info', `Copied <code>${escapeHtml(text)}</code> to clipboard.`);
  });

  el.tryFormulaBtn.addEventListener('click', () => {
    const ex = getCurrentExercise();
    const target = state.activeTier === 'Sandbox' ? state.selectedCell : ex.target;
    const formulaToUse = state.activeTier === 'Sandbox' ? el.solutionFormulaText.textContent : ex.solution;
    pushUndoSnapshot();
    setCellFormulaOrValue(target.row, target.col, formulaToUse);
    if (state.activeTier !== 'Sandbox' && ex.fillRange) {
      for (let r = ex.fillRange.rMin + 1; r <= ex.fillRange.rMax; r++) {
        const shifted = shiftFormulaReferences(formulaToUse, r - target.row, 0);
        setCellFormulaOrValue(r, target.col, shifted);
      }
      state.selectedCell = { row: target.row, col: target.col };
      state.selectionAnchor = { row: ex.fillRange.rMin, col: ex.fillRange.cMin };
      state.selectionEnd = { row: ex.fillRange.rMax, col: ex.fillRange.cMax };
      renderSpreadsheetGrid();
      showFeedback('info', `Inserted <code>${escapeHtml(formulaToUse)}</code> into <strong>${cellCoordsToA1(target.row, target.col)}</strong> and auto-filled down to <strong>${cellCoordsToA1(ex.fillRange.rMax, ex.fillRange.cMax)}</strong>!`);
      return;
    }
    setSingleCellSelection(target.row, target.col);
    renderSpreadsheetGrid();
    showFeedback('info', `Inserted <code>${escapeHtml(formulaToUse)}</code> into <strong>${cellCoordsToA1(target.row, target.col)}</strong> and evaluated it!`);
  });

  el.resetGridBtn.addEventListener('click', () => {
    if (state.isCustomWorkbookMode && state.activeCustomSheet) {
      loadUploadedSheet(state.activeCustomSheet);
    } else {
      loadCurrentExercise();
    }
  });

  el.checkAnswerBtn.addEventListener('click', checkCurrentExerciseAnswer);
  el.closeResultToastBtn.addEventListener('click', () => el.resultToastPopup.classList.add('hidden'));

  // Stage Switcher Buttons
  [1, 2, 3].forEach((s) => {
    const btn = el[`stageBtn${s}`];
    if (btn) {
      btn.addEventListener('click', () => {
        setDifficultyStage(s);
      });
    }
  });

  if (el.toastNextStageBtn) {
    el.toastNextStageBtn.addEventListener('click', () => {
      el.resultToastPopup.classList.add('hidden');
      const curStage = state.activeStage || 1;
      if (curStage < 3) {
        setDifficultyStage(curStage + 1);
      } else {
        el.nextFormulaBtn.click();
      }
    });
  }

  el.toastNextFormulaBtn.addEventListener('click', () => {
    el.resultToastPopup.classList.add('hidden');
    state.activeStage = 1;
    el.nextFormulaBtn.click();
  });
  el.xlsxUploadInput.addEventListener('change', handleExcelFileUpload);

  // Top Formula Bar events
  el.formulaBarInput.addEventListener('focus', () => {
    if (!state.editingCell) {
      state.isEditingFormulaBar = true;
      state.activeFormulaInputEl = el.formulaBarInput;
      state.preEditRawValue = el.formulaBarInput.value;
      state.clipboardRange = null;
      renderRangeOverlays();
    }
  });

  el.formulaBarInput.addEventListener('input', () => {
    state.activeFormulaInputEl = el.formulaBarInput;
    const inlineInput = document.getElementById('inlineCellInput');
    if (inlineInput) inlineInput.value = el.formulaBarInput.value;
    handleFormulaTextChange(el.formulaBarInput);
  });

  el.formulaBarInput.addEventListener('keydown', (e) => handleEditorKeyDown(e, el.formulaBarInput));
  el.formulaCancelBtn.addEventListener('click', cancelCellEdit);
  el.formulaCommitBtn.addEventListener('click', () => commitCellEdit(true));

  // Global mouseup to finalize drags (multi-cell selection, auto-fill handle, range move/resize)
  if (!window.__formulaLabWindowEventsBound) {
    window.__formulaLabWindowEventsBound = true;
    window.addEventListener('mouseup', () => {
    if (state.isAutoFillDragging && state.autoFillPreviewEnd) {
      applyAutoFillDrag(state.autoFillPreviewEnd);
    }
    state.isSelectingCells = false;
    state.isFormulaPointDragging = false;
    state.formulaPointAnchor = null;
    state.activeRefManip = null;
    state.isAutoFillDragging = false;
    state.autoFillPreviewEnd = null;
    renderRangeOverlays();
  });

  // Global Excel Keyboard Shortcuts when not typing inside an input
  window.addEventListener('keydown', (e) => {

    const ctrl = e.ctrlKey || e.metaKey;
    if (state.currentView === 'lab' && ctrl && e.key === 'Enter') {
      e.preventDefault();
      checkCurrentExerciseAnswer();
      return;
    }

    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

    if (state.currentView === 'lab' && e.altKey && e.key === 'ArrowLeft') {
      e.preventDefault();
      if (el.prevFormulaBtn && !el.prevFormulaBtn.disabled) el.prevFormulaBtn.click();
      return;
    }
    if (state.currentView === 'lab' && e.altKey && e.key === 'ArrowRight') {
      e.preventDefault();
      if (el.nextFormulaBtn && !el.nextFormulaBtn.disabled) el.nextFormulaBtn.click();
      return;
    }

    if (ctrl && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) performRedo();
      else performUndo();
      return;
    }
    if (ctrl && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      performRedo();
      return;
    }
    if (ctrl && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      copySelectedCells(false);
      return;
    }
    if (ctrl && e.key.toLowerCase() === 'x') {
      e.preventDefault();
      copySelectedCells(true);
      return;
    }
    if (ctrl && e.key.toLowerCase() === 'v') {
      e.preventDefault();
      pasteClipboardCells();
      return;
    }
    if (ctrl && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      const maxR = Math.max(13, state.rawGridData.length + 3);
      const maxC = Math.max(7, state.rawGridData.reduce((m, r) => Math.max(m, r.length), 0) + 1);
      state.selectionAnchor = { row: 0, col: 0 };
      state.selectionEnd = { row: maxR, col: maxC };
      renderSpreadsheetGrid();
      return;
    }

    if (e.key === 'Escape') {
      state.clipboardRange = null;
      setSingleCellSelection(state.selectedCell.row, state.selectedCell.col);
      renderSpreadsheetGrid();
      return;
    }

    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      clearSelectedRange();
      return;
    }

    if (e.key === 'Enter' || e.key === 'F2') {
      e.preventDefault();
      startInlineCellEdit(state.selectedCell.row, state.selectedCell.col);
      return;
    }

    // Arrow key navigation (with Shift range expansion)
    const arrowDeltas = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    if (arrowDeltas[e.key]) {
      e.preventDefault();
      const [dr, dc] = arrowDeltas[e.key];
      if (e.shiftKey) {
        const curEnd = state.selectionEnd || state.selectedCell;
        state.selectionEnd = {
          row: Math.max(0, curEnd.row + dr),
          col: Math.max(0, curEnd.col + dc)
        };
      } else {
        const nr = Math.max(0, state.selectedCell.row + dr);
        const nc = Math.max(0, state.selectedCell.col + dc);
        setSingleCellSelection(nr, nc);
      }
      renderSpreadsheetGrid();
      return;
    }

    // Direct typing into selected cell (e.g., typing "=" or numbers/letters)
    if (!ctrl && !e.altKey && e.key.length === 1) {
      e.preventDefault();
      const { row, col } = state.selectedCell;
      state.clipboardRange = null;
      state.editingCell = { row, col };
      state.isEditingFormulaBar = false;
      state.preEditRawValue = String(getRawCellFormula(row, col) || '');
      setSingleCellSelection(row, col);
      renderSpreadsheetGrid();
      const inlineInput = document.getElementById('inlineCellInput');
      if (inlineInput) {
        inlineInput.value = e.key;
        el.formulaBarInput.value = e.key;
        inlineInput.focus();
        inlineInput.setSelectionRange(1, 1);
        handleFormulaTextChange(inlineInput);
      }
    }
  });
  }
}

