// =========================================================================
// 7. FORMULA AUTOCOMPLETE, PARAMETER SCREENTIP & COMMIT/CANCEL
// =========================================================================
function handleFormulaTextChange(inputEl) {
  const val = inputEl.value;
  const caret = inputEl.selectionStart ?? val.length;
  renderRangeOverlays();

  if (!val.startsWith('=')) {
    hideAutocompleteAndTip();
    return;
  }

  // Check if typing a function name token right before caret
  const beforeCaret = val.slice(0, caret);
  const tokenMatch = beforeCaret.match(/(?:^|[=,(+\-*/&<> ])([A-Za-z][A-Za-z0-9.]*)$/);

  if (tokenMatch) {
    const typedPrefix = tokenMatch[1].toUpperCase();
    const matches = ALL_EXERCISES.filter((fn) => fn.id.startsWith(typedPrefix));
    if (matches.length > 0) {
      state.acMatches = matches;
      state.acSelectedIndex = 0;
      state.acTokenStart = caret - tokenMatch[1].length;
      state.acTokenEnd = caret;
      showAutocompletePopup(inputEl);
      el.screenTipPopup.classList.add('hidden');
      return;
    }
  }

  el.acPopup.classList.add('hidden');
  state.acMatches = [];

  // Check if inside function parentheses to display Parameter ScreenTip
  const openFnMatch = findEnclosingFunctionCall(beforeCaret);
  if (openFnMatch) {
    const fnMeta = ALL_EXERCISES.find((f) => f.id === openFnMatch.fnName);
    if (fnMeta) {
      showParameterScreenTip(inputEl, fnMeta, openFnMatch.argIndex);
      return;
    }
  }

  el.screenTipPopup.classList.add('hidden');
}

function findEnclosingFunctionCall(beforeCaret) {
  let depth = 0;
  let argIndex = 0;
  let inQuotes = false;
  for (let i = beforeCaret.length - 1; i >= 0; i--) {
    const ch = beforeCaret[i];
    if (ch === '"') inQuotes = !inQuotes;
    if (inQuotes) continue;
    if (ch === ')') depth++;
    else if (ch === '(') {
      if (depth === 0) {
        const prefix = beforeCaret.slice(0, i);
        const fnMatch = prefix.match(/([A-Za-z][A-Za-z0-9.]*)$/);
        if (fnMatch) return { fnName: fnMatch[1].toUpperCase(), argIndex };
        return null;
      }
      depth--;
    } else if (ch === ',' && depth === 0) {
      argIndex++;
    }
  }
  return null;
}

function showAutocompletePopup(anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  el.acPopup.style.left = `${Math.min(rect.left, window.innerWidth - 335)}px`;
  el.acPopup.style.top = `${Math.min(rect.bottom + 6, window.innerHeight - 250)}px`;
  el.acPopup.classList.remove('hidden');

  el.acList.innerHTML = state.acMatches
    .map((m, idx) => {
      const active = idx === state.acSelectedIndex;
      const rowCls = active
        ? 'bg-excel-600 text-white'
        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100';
      return `<button type="button" data-ac-idx="${idx}" class="w-full px-3 py-2 text-left flex items-center justify-between text-xs font-mono transition-colors ${rowCls}">
        <span class="font-bold">${m.id}</span>
        <span class="text-[10px] opacity-75 font-sans">${m.category}</span>
      </button>`;
    })
    .join('');

  el.acDescription.textContent = state.acMatches[state.acSelectedIndex]?.explanation || '';

  el.acList.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const idx = Number(btn.getAttribute('data-ac-idx'));
      applyAutocompleteSelection(idx);
    });
  });
}

function applyAutocompleteSelection(index) {
  const chosen = state.acMatches[index];
  if (!chosen) return;
  const inputEl = state.activeFormulaInputEl || el.formulaBarInput;
  const val = inputEl.value;
  const insertion = `${chosen.id}(`;
  const updated = val.slice(0, state.acTokenStart) + insertion + val.slice(state.acTokenEnd);
  inputEl.value = updated;
  el.formulaBarInput.value = updated;
  const newCaret = state.acTokenStart + insertion.length;
  inputEl.focus();
  inputEl.setSelectionRange(newCaret, newCaret);
  el.acPopup.classList.add('hidden');
  state.acMatches = [];
  handleFormulaTextChange(inputEl);
}

function showParameterScreenTip(anchorEl, fnMeta, activeArgIdx) {
  const rect = anchorEl.getBoundingClientRect();
  el.screenTipPopup.style.left = `${Math.min(rect.left, window.innerWidth - 360)}px`;
  el.screenTipPopup.style.top = `${Math.min(rect.bottom + 6, window.innerHeight - 110)}px`;

  const paramsHtml = fnMeta.params
    .map((p, idx) =>
      idx === activeArgIdx
        ? `<span class="px-1 py-0.5 rounded bg-emerald-600 text-white font-bold">${escapeHtml(p)}</span>`
        : `<span class="text-slate-600 dark:text-slate-300">${escapeHtml(p)}</span>`
    )
    .join(', ');

  el.screenTipSyntax.innerHTML = `<span class="font-bold text-excel-700 dark:text-emerald-400">${fnMeta.id}</span>(${paramsHtml})`;
  el.screenTipDesc.textContent = fnMeta.explanation;
  el.screenTipPopup.classList.remove('hidden');
}

function hideAutocompleteAndTip() {
  el.acPopup.classList.add('hidden');
  el.screenTipPopup.classList.add('hidden');
  state.acMatches = [];
}

function autoBalanceParentheses(formulaStr) {
  if (!formulaStr.startsWith('=')) return formulaStr;
  let openCount = 0;
  let inQuotes = false;
  for (const ch of formulaStr) {
    if (ch === '"') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (ch === '(') openCount++;
      else if (ch === ')') openCount = Math.max(0, openCount - 1);
    }
  }
  return formulaStr + ')'.repeat(openCount);
}

function commitCellEdit(advanceRowDown = true) {
  const targetCell = state.editingCell || state.selectedCell;
  const inputEl = state.activeFormulaInputEl || el.formulaBarInput;
  let finalVal = inputEl.value;

  if (finalVal.trim().startsWith('=')) {
    finalVal = autoBalanceParentheses(finalVal.trim());
  }

  const prevRaw = String(getRawCellFormula(targetCell.row, targetCell.col) || '');
  if (finalVal !== prevRaw) {
    pushUndoSnapshot();
    setCellFormulaOrValue(targetCell.row, targetCell.col, finalVal);
  }

  state.editingCell = null;
  state.isEditingFormulaBar = false;
  state.activeFormulaInputEl = null;
  state.lastInsertedRefSpan = null;
  hideAutocompleteAndTip();

  if (advanceRowDown) {
    setSingleCellSelection(targetCell.row + 1, targetCell.col);
  } else {
    setSingleCellSelection(targetCell.row, targetCell.col);
  }
  renderSpreadsheetGrid();
}

function cancelCellEdit() {
  state.editingCell = null;
  state.isEditingFormulaBar = false;
  state.activeFormulaInputEl = null;
  state.lastInsertedRefSpan = null;
  state.clipboardRange = null;
  hideAutocompleteAndTip();
  el.formulaBarInput.value = String(getRawCellFormula(state.selectedCell.row, state.selectedCell.col) || '');
  renderSpreadsheetGrid();
}

function handleEditorKeyDown(e, inputEl) {
  if (state.acMatches.length > 0 && !el.acPopup.classList.contains('hidden')) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.acSelectedIndex = (state.acSelectedIndex + 1) % state.acMatches.length;
      showAutocompletePopup(inputEl);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.acSelectedIndex = (state.acSelectedIndex - 1 + state.acMatches.length) % state.acMatches.length;
      showAutocompletePopup(inputEl);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      applyAutocompleteSelection(state.acSelectedIndex);
      return;
    }
  }

  if (e.key === 'Enter') {
    e.preventDefault();
    commitCellEdit(true);
    return;
  }

  if (e.key === 'Escape') {
    e.preventDefault();
    cancelCellEdit();
    return;
  }

  if (e.key === 'F4' && inputEl.value.startsWith('=')) {
    e.preventDefault();
    toggleF4ReferenceAtCaret(inputEl);
  }
}

function toggleF4ReferenceAtCaret(inputEl) {
  const val = inputEl.value;
  const caret = inputEl.selectionStart ?? val.length;
  const refs = extractAllReferenceRects(val);
  const hit = refs.find((r) => caret >= r.start && caret <= r.end);
  if (!hit) return;

  const cycleSingle = (p) => {
    const colLetters = colIndexToLetter(p.col);
    const rowNum = p.row + 1;
    if (!p.absCol && !p.absRow) return `$${colLetters}$${rowNum}`;
    if (p.absCol && p.absRow) return `${colLetters}$${rowNum}`;
    if (!p.absCol && p.absRow) return `$${colLetters}${rowNum}`;
    return `${colLetters}${rowNum}`;
  };

  const toggled = hit.token.includes(':')
    ? `${cycleSingle(hit.p1)}:${cycleSingle(hit.p2)}`
    : cycleSingle(hit.p1);
  const updated = replaceRefTokenAtSpan(val, hit.start, hit.end, toggled);
  inputEl.value = updated;
  el.formulaBarInput.value = updated;
  inputEl.setSelectionRange(hit.start, hit.start + toggled.length);
  renderRangeOverlays();
}

