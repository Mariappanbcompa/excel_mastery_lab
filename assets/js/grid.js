// =========================================================================
// 6. SPREADSHEET GRID RENDERER, RANGE OVERLAYS & INTERACTIVE HANDLES
// =========================================================================
function getCurrentExercise() {
  if (state.activeTier === 'Sandbox') return SANDBOX_EXERCISE;
  const ex = ALL_EXERCISES.find((e) => e.id === state.activeExerciseId) || ALL_EXERCISES[0];
  const stageNum = state.activeStage || 1;
  if (ex && ex.stages && ex.stages[stageNum]) {
    const stageData = ex.stages[stageNum];
    return {
      ...ex,
      ...stageData,
      stage: stageNum,
      example: ex.example // Keep generic A1 example
    };
  }
  return ex;
}

function formatDisplayValue(val) {
  if (val === '' || val === null || val === undefined) return '';
  if (typeof val === 'object' && val.value) return val.value;
  if (typeof val === 'boolean') return val ? 'TRUE' : 'FALSE';
  if (typeof val === 'number') {
    return Number.isInteger(val) ? val.toLocaleString('en-US') : Number(val.toFixed(4)).toLocaleString('en-US');
  }
  return String(val);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setSingleCellSelection(row, col) {
  state.selectedCell = { row, col };
  state.selectionAnchor = { row, col };
  state.selectionEnd = { row, col };
}

function isCurrentlyEditingFormula() {
  const val = state.activeFormulaInputEl
    ? state.activeFormulaInputEl.value
    : el.formulaBarInput.value;
  return (Boolean(state.editingCell) || state.isEditingFormulaBar) && val.trim().startsWith('=');
}

function renderSpreadsheetGrid() {
  const exercise = getCurrentExercise();
  const totalRows = Math.max(14, state.rawGridData.length + 4);
  const totalCols = Math.max(
    8,
    state.rawGridData.reduce((max, r) => Math.max(max, r.length), 0) + 2
  );

  const selRect = getNormalizedSelectionRect();
  const activeFormulaStr =
    state.editingCell || state.isEditingFormulaBar
      ? (state.activeFormulaInputEl ? state.activeFormulaInputEl.value : el.formulaBarInput.value)
      : String(getRawCellFormula(state.selectedCell.row, state.selectedCell.col) || '');
  const parsedRefs = activeFormulaStr.startsWith('=') ? extractAllReferenceRects(activeFormulaStr) : [];

  let html = '<thead><tr>';
<<<<<<< HEAD
  html += '<th class="sticky top-0 left-0 z-20 w-11 min-w-[44px] excel-col-header"></th>';
  for (let c = 0; c < totalCols; c++) {
    const isColInSel = c >= selRect.cMin && c <= selRect.cMax;
    const isColReferenced = parsedRefs.some((ref) => c >= ref.cMin && c <= ref.cMax);
    let thCls = 'sticky top-0 z-10 min-w-[104px] px-2 py-1 text-center font-sans text-[11px] excel-col-header ';
    if (isColInSel) {
      thCls += 'excel-header-active';
    } else if (isColReferenced) {
      thCls += 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300';
=======
  html += '<th class="sticky top-0 left-0 z-20 w-11 min-w-[44px] bg-slate-100 dark:bg-slate-800 border-b border-r border-slate-200 dark:border-slate-700"></th>';
  for (let c = 0; c < totalCols; c++) {
    const isColInSel = c >= selRect.cMin && c <= selRect.cMax;
    const isColReferenced = parsedRefs.some((ref) => c >= ref.cMin && c <= ref.cMax);
    let thCls = 'sticky top-0 z-10 min-w-[104px] px-2 py-1.5 text-center font-mono text-xs font-semibold border-b border-r border-slate-200 dark:border-slate-700 ';
    if (isColInSel) {
      thCls += 'bg-emerald-100/80 dark:bg-emerald-950/70 text-excel-700 dark:text-emerald-300 font-bold';
    } else if (isColReferenced) {
      thCls += 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300';
    } else {
      thCls += 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
    }
    html += `<th class="${thCls}">${colIndexToLetter(c)}</th>`;
  }
  html += '</tr></thead><tbody>';

  for (let r = 0; r < totalRows; r++) {
    const isRowInSel = r >= selRect.rMin && r <= selRect.rMax;
    const isRowReferenced = parsedRefs.some((ref) => r >= ref.rMin && r <= ref.rMax);
<<<<<<< HEAD
    let rowHdrCls = 'sticky left-0 z-10 px-2 py-1 text-center font-sans text-[11px] excel-row-header ';
    if (isRowInSel) {
      rowHdrCls += 'excel-row-header-active';
    } else if (isRowReferenced) {
      rowHdrCls += 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300';
=======
    let rowHdrCls = 'sticky left-0 z-10 px-2 py-1.5 text-center font-mono text-xs font-semibold border-b border-r border-slate-200 dark:border-slate-700 ';
    if (isRowInSel) {
      rowHdrCls += 'bg-emerald-100/80 dark:bg-emerald-950/70 text-excel-700 dark:text-emerald-300 font-bold';
    } else if (isRowReferenced) {
      rowHdrCls += 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300';
    } else {
      rowHdrCls += 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400';
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
    }

    html += `<tr><td class="${rowHdrCls}">${r + 1}</td>`;

    for (let c = 0; c < totalCols; c++) {
      const isSelected = state.selectedCell.row === r && state.selectedCell.col === c;
      const isInSelectionRange =
        r >= selRect.rMin && r <= selRect.rMax && c >= selRect.cMin && c <= selRect.cMax;
      const isEditingThis =
        state.editingCell && state.editingCell.row === r && state.editingCell.col === c;
      const isTarget =
        !state.isCustomWorkbookMode &&
        state.activeTier !== 'Sandbox' &&
        exercise.target &&
        exercise.target.row === r &&
        exercise.target.col === c;
      const isFillTargetZone =
        !state.isCustomWorkbookMode &&
        state.activeTier !== 'Sandbox' &&
        exercise.fillRange &&
        !isTarget &&
        r >= exercise.fillRange.rMin &&
        r <= exercise.fillRange.rMax &&
        c >= exercise.fillRange.cMin &&
        c <= exercise.fillRange.cMax;
      const isCopied =
        state.clipboardRange &&
        r >= state.clipboardRange.rMin &&
        r <= state.clipboardRange.rMax &&
        c >= state.clipboardRange.cMin &&
        c <= state.clipboardRange.cMax;
      const isAutoFillCorner =
        !isEditingThis && r === selRect.rMax && c === selRect.cMax;

      const evalVal = getEvaluatedCellValue(r, c);
      const isNumeric = typeof evalVal === 'number';
      const isHeaderRow = r === 0 && !state.isCustomWorkbookMode;

      let cellCls = 'relative px-2.5 py-1.5 border-b border-r border-slate-200/80 dark:border-slate-800 whitespace-nowrap transition-colors ';
      if (isHeaderRow) cellCls += 'font-bold bg-slate-50/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 ';
      if (isNumeric) cellCls += 'text-right font-mono ';
      else cellCls += 'text-left ';
      if (isSelected) cellCls += 'excel-cell-selected ';
      else if (isInSelectionRange) cellCls += 'excel-cell-in-range ';
      if (isTarget) cellCls += 'target-cell-pulse bg-emerald-50/70 dark:bg-emerald-950/35 ';
      else if (isFillTargetZone) cellCls += 'bg-emerald-50/35 dark:bg-emerald-950/15 border-dashed ';
      if (isCopied) cellCls += 'excel-copied-cell ';

      if (isEditingThis) {
        const rawVal = String(getRawCellFormula(r, c) || '');
        cellCls += 'p-0 bg-white dark:bg-slate-900 ';
        html += `<td data-row="${r}" data-col="${c}" class="${cellCls}">
          <input
            id="inlineCellInput"
            type="text"
            autocomplete="off"
            spellcheck="false"
            value="${escapeHtml(rawVal)}"
            class="w-full h-full px-2 py-1 font-mono text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none ring-2 ring-excel-600"
          />
        </td>`;
      } else {
        const disp = formatDisplayValue(evalVal);
        const isError = typeof disp === 'string' && disp.startsWith('#');
        if (isError) cellCls += 'text-rose-600 dark:text-rose-400 font-mono font-semibold ';
        html += `<td data-row="${r}" data-col="${c}" class="${cellCls}">
          <span>${escapeHtml(disp)}</span>
          ${isAutoFillCorner ? '<div id="excelFillHandle" class="excel-fill-handle" title="Drag to auto-fill cells"></div>' : ''}
        </td>`;
      }
    }
    html += '</tr>';
  }

  html += '</tbody>';
  el.spreadsheetTable.innerHTML = html;

  // Update Name Box & Formula Bar
  if (selRect.rMin === selRect.rMax && selRect.cMin === selRect.cMax) {
    el.nameBoxCellRef.textContent = cellCoordsToA1(state.selectedCell.row, state.selectedCell.col);
  } else {
    el.nameBoxCellRef.textContent = `${selRect.rMax - selRect.rMin + 1}R × ${selRect.cMax - selRect.cMin + 1}C`;
  }

  if (!state.editingCell && !state.isEditingFormulaBar) {
    el.formulaBarInput.value = String(getRawCellFormula(state.selectedCell.row, state.selectedCell.col) || '');
  }

  // Update Status Bar numeric summary (Sum / Count)
  let numSum = 0;
  let numCount = 0;
  let nonEmptyCount = 0;
  for (let r = selRect.rMin; r <= selRect.rMax; r++) {
    for (let c = selRect.cMin; c <= selRect.cMax; c++) {
      const v = getEvaluatedCellValue(r, c);
      if (v !== '' && v !== null && v !== undefined) {
        nonEmptyCount++;
        if (typeof v === 'number') {
          numSum += v;
          numCount++;
        }
      }
    }
  }
  if (nonEmptyCount > 1) {
    el.statusBarStats.textContent =
      numCount > 0
        ? `Count: ${nonEmptyCount}  |  Sum: ${formatDisplayValue(numSum)}`
        : `Count: ${nonEmptyCount}`;
  } else {
    el.statusBarStats.textContent = '';
  }

  // Bind inline editor if active
  const inlineInput = document.getElementById('inlineCellInput');
  if (inlineInput) {
    state.activeFormulaInputEl = inlineInput;
    inlineInput.focus();
    const len = inlineInput.value.length;
    inlineInput.setSelectionRange(len, len);

    inlineInput.addEventListener('input', () => {
      el.formulaBarInput.value = inlineInput.value;
      handleFormulaTextChange(inlineInput);
    });

    inlineInput.addEventListener('keydown', (e) => handleEditorKeyDown(e, inlineInput));
  }

  // Bind bottom-right fill handle drag
  const fillHandle = document.getElementById('excelFillHandle');
  if (fillHandle) {
    fillHandle.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.isAutoFillDragging = true;
      state.autoFillPreviewEnd = { ...state.selectedCell };
    });
  }

  // Bind cell mouse events (selection, double-click edit, formula range point-and-drag)
  el.spreadsheetTable.querySelectorAll('td[data-row]').forEach((td) => {
    td.addEventListener('mousedown', (e) => {
      const r = Number(td.getAttribute('data-row'));
      const c = Number(td.getAttribute('data-col'));

      // Double-click detection via e.detail >= 2 so 2nd click never cancels inline edit
      if (e.detail >= 2) {
        e.preventDefault();
        startInlineCellEdit(r, c);
        return;
      }

      // If user is currently editing a formula (starts with "="), insert/drag cell reference!
      if (isCurrentlyEditingFormula()) {
        e.preventDefault();
        state.isFormulaPointDragging = true;
        state.formulaPointAnchor = { row: r, col: c };
        insertOrUpdateFormulaReference({ row: r, col: c }, { row: r, col: c }, true);
        return;
      }

      // Commit any open non-formula edit first
      if (state.editingCell) {
        if (state.editingCell.row === r && state.editingCell.col === c) return;
        commitCellEdit(false);
      } else if (state.isEditingFormulaBar) {
        commitCellEdit(false);
      }

      if (e.shiftKey) {
        state.selectionEnd = { row: r, col: c };
        renderSpreadsheetGrid();
        return;
      }

      state.isSelectingCells = true;
      setSingleCellSelection(r, c);
      renderSpreadsheetGrid();
    });

    td.addEventListener('mouseenter', () => {
      const r = Number(td.getAttribute('data-row'));
      const c = Number(td.getAttribute('data-col'));

      if (state.isAutoFillDragging) {
        state.autoFillPreviewEnd = { row: r, col: c };
        renderRangeOverlays();
        return;
      }

      if (state.activeRefManip) {
        handleActiveRefDragOverCell(r, c);
        return;
      }

      if (state.isFormulaPointDragging && state.formulaPointAnchor) {
        insertOrUpdateFormulaReference(state.formulaPointAnchor, { row: r, col: c }, false);
        return;
      }

      if (state.isSelectingCells) {
        state.selectionEnd = { row: r, col: c };
        renderSpreadsheetGrid();
      }
    });
  });

  renderRangeOverlays();
}

function startInlineCellEdit(row, col) {
  if (state.editingCell && (state.editingCell.row !== row || state.editingCell.col !== col)) {
    commitCellEdit(false);
  }
  state.clipboardRange = null;
  setSingleCellSelection(row, col);
  state.editingCell = { row, col };
  state.isEditingFormulaBar = false;
  state.preEditRawValue = String(getRawCellFormula(row, col) || '');
  state.lastInsertedRefSpan = null;
  renderSpreadsheetGrid();
  const inlineInput = document.getElementById('inlineCellInput');
  if (inlineInput) handleFormulaTextChange(inlineInput);
}

// Render color-coded formula range boxes with 4 corner resize handles & 4 border move edges
function renderRangeOverlays() {
  el.rangeOverlaysLayer.innerHTML = '';

  // 1. Render Auto-Fill dashed preview box if dragging corner fill handle
  if (state.isAutoFillDragging && state.autoFillPreviewEnd) {
    const baseRect = getNormalizedSelectionRect();
    const rMin = Math.min(baseRect.rMin, state.autoFillPreviewEnd.row);
    const rMax = Math.max(baseRect.rMax, state.autoFillPreviewEnd.row);
    const cMin = Math.min(baseRect.cMin, state.autoFillPreviewEnd.col);
    const cMax = Math.max(baseRect.cMax, state.autoFillPreviewEnd.col);
    const box = computeGridRectPixelBounds(rMin, rMax, cMin, cMax);
    if (box) {
      const div = document.createElement('div');
      div.className = 'range-overlay-box';
      div.style.left = `${box.left}px`;
      div.style.top = `${box.top}px`;
      div.style.width = `${box.width}px`;
      div.style.height = `${box.height}px`;
      div.style.border = '2px dashed #107c41';
      div.style.backgroundColor = 'rgba(16, 124, 65, 0.08)';
      el.rangeOverlaysLayer.appendChild(div);
    }
  }

  // 2. Render color-coded formula reference boxes when editing a formula
  const formulaStr =
    state.editingCell || state.isEditingFormulaBar
      ? (state.activeFormulaInputEl ? state.activeFormulaInputEl.value : el.formulaBarInput.value)
      : '';
  if (!formulaStr.startsWith('=')) return;

  const refs = extractAllReferenceRects(formulaStr);
  refs.forEach((ref, idx) => {
    const bounds = computeGridRectPixelBounds(ref.rMin, ref.rMax, ref.cMin, ref.cMax);
    if (!bounds) return;

    const color = REF_HIGHLIGHT_PALETTE[idx % REF_HIGHLIGHT_PALETTE.length];
    const box = document.createElement('div');
    box.className = 'range-overlay-box';
    box.style.left = `${bounds.left}px`;
    box.style.top = `${bounds.top}px`;
    box.style.width = `${bounds.width}px`;
    box.style.height = `${bounds.height}px`;
    box.style.border = `2px solid ${color.border}`;
    box.style.backgroundColor = color.bg;

    // 4 Border Edge Move Handles (grab any edge to shift E2:E5 -> F2:F5)
    const edges = [
      { top: '-4px', left: '6px', right: '6px', height: '8px' },
      { bottom: '-4px', left: '6px', right: '6px', height: '8px' },
      { left: '-4px', top: '6px', bottom: '6px', width: '8px' },
      { right: '-4px', top: '6px', bottom: '6px', width: '8px' }
    ];
    edges.forEach((edgePos) => {
      const edgeEl = document.createElement('div');
      edgeEl.className = 'range-edge-handle';
      Object.assign(edgeEl.style, edgePos);
      edgeEl.title = `Drag border to move ${ref.token}`;
      edgeEl.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        state.activeRefManip = {
          mode: 'move',
          refIndex: idx,
          startCell: getCellCoordsFromMouseEvent(e) || { row: ref.rMin, col: ref.cMin },
          origRect: { rMin: ref.rMin, rMax: ref.rMax, cMin: ref.cMin, cMax: ref.cMax, p1: ref.p1, p2: ref.p2 }
        };
      });
      box.appendChild(edgeEl);
    });

    // 4 Corner Resize Handles (grab any corner to expand/shrink E2:E5 -> E2:E8)
    const corners = [
      { name: 'tl', top: '-5px', left: '-5px', cursor: 'nwse-resize', anchor: { row: ref.rMax, col: ref.cMax } },
      { name: 'tr', top: '-5px', right: '-5px', cursor: 'nesw-resize', anchor: { row: ref.rMax, col: ref.cMin } },
      { name: 'bl', bottom: '-5px', left: '-5px', cursor: 'nesw-resize', anchor: { row: ref.rMin, col: ref.cMax } },
      { name: 'br', bottom: '-5px', right: '-5px', cursor: 'nwse-resize', anchor: { row: ref.rMin, col: ref.cMin } }
    ];
    corners.forEach((cInfo) => {
      const h = document.createElement('div');
      h.className = 'range-corner-handle';
      h.style.backgroundColor = color.border;
      h.style.cursor = cInfo.cursor;
      if (cInfo.top) h.style.top = cInfo.top;
      if (cInfo.bottom) h.style.bottom = cInfo.bottom;
      if (cInfo.left) h.style.left = cInfo.left;
      if (cInfo.right) h.style.right = cInfo.right;
      h.title = `Drag corner to resize ${ref.token}`;
      h.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        state.activeRefManip = {
          mode: 'resize',
          refIndex: idx,
          anchorCorner: cInfo.anchor,
          origRect: { p1: ref.p1, p2: ref.p2 }
        };
      });
      box.appendChild(h);
    });

    el.rangeOverlaysLayer.appendChild(box);
  });
}

function computeGridRectPixelBounds(rMin, rMax, cMin, cMax) {
  const tl = el.spreadsheetTable.querySelector(`td[data-row="${rMin}"][data-col="${cMin}"]`);
  const br = el.spreadsheetTable.querySelector(`td[data-row="${rMax}"][data-col="${cMax}"]`);
  if (!tl || !br) return null;
  return {
    left: tl.offsetLeft,
    top: tl.offsetTop,
    width: br.offsetLeft + br.offsetWidth - tl.offsetLeft,
    height: br.offsetTop + br.offsetHeight - tl.offsetTop
  };
}

function getCellCoordsFromMouseEvent(e) {
  const target = document.elementFromPoint(e.clientX, e.clientY);
  const td = target ? target.closest('td[data-row]') : null;
  if (!td) return null;
  return { row: Number(td.getAttribute('data-row')), col: Number(td.getAttribute('data-col')) };
}

function handleActiveRefDragOverCell(hoverRow, hoverCol) {
  const manip = state.activeRefManip;
  if (!manip) return;
  const inputEl = state.activeFormulaInputEl || el.formulaBarInput;
  const formulaStr = inputEl.value;
  const refs = extractAllReferenceRects(formulaStr);
  const targetRef = refs[manip.refIndex];
  if (!targetRef) return;

  let newRMin, newRMax, newCMin, newCMax;
  if (manip.mode === 'resize') {
    newRMin = Math.min(manip.anchorCorner.row, hoverRow);
    newRMax = Math.max(manip.anchorCorner.row, hoverRow);
    newCMin = Math.min(manip.anchorCorner.col, hoverCol);
    newCMax = Math.max(manip.anchorCorner.col, hoverCol);
  } else {
    const dRow = hoverRow - manip.startCell.row;
    const dCol = hoverCol - manip.startCell.col;
    const height = manip.origRect.rMax - manip.origRect.rMin;
    const width = manip.origRect.cMax - manip.origRect.cMin;
    newRMin = Math.max(0, manip.origRect.rMin + dRow);
    newRMax = newRMin + height;
    newCMin = Math.max(0, manip.origRect.cMin + dCol);
    newCMax = newCMin + width;
  }

  const newToken = formatRectToRangeToken(
    newRMin,
    newRMax,
    newCMin,
    newCMax,
    manip.origRect.p1,
    manip.origRect.p2
  );
  const updatedFormula = replaceRefTokenAtSpan(formulaStr, targetRef.start, targetRef.end, newToken);
  inputEl.value = updatedFormula;
  el.formulaBarInput.value = updatedFormula;
  const newCaret = targetRef.start + newToken.length;
  inputEl.focus();
  inputEl.setSelectionRange(newCaret, newCaret);
  renderRangeOverlays();
}

// Insert or update clicked/dragged range into the active formula editor
function insertOrUpdateFormulaReference(anchorCell, endCell, isInitialClick) {
  const inputEl = state.activeFormulaInputEl || el.formulaBarInput;
  const val = inputEl.value;
  const rMin = Math.min(anchorCell.row, endCell.row);
  const rMax = Math.max(anchorCell.row, endCell.row);
  const cMin = Math.min(anchorCell.col, endCell.col);
  const cMax = Math.max(anchorCell.col, endCell.col);
  const rangeToken = formatRectToRangeToken(rMin, rMax, cMin, cMax);

  if (!isInitialClick && state.lastInsertedRefSpan) {
    const { start, end } = state.lastInsertedRefSpan;
    const updated = val.slice(0, start) + rangeToken + val.slice(end);
    inputEl.value = updated;
    el.formulaBarInput.value = updated;
    state.lastInsertedRefSpan = { start, end: start + rangeToken.length };
    inputEl.focus();
    inputEl.setSelectionRange(state.lastInsertedRefSpan.end, state.lastInsertedRefSpan.end);
    renderRangeOverlays();
    return;
  }

  const caret = inputEl.selectionStart ?? val.length;
  const before = val.slice(0, caret);
  const after = val.slice(caret);

  // Replace an existing reference immediately preceding the caret if user clicks another cell
  const trailingRefMatch = before.match(/(\$?[A-Za-z]{1,3}\$?\d+(?::\$?[A-Za-z]{1,3}\$?\d+)?)$/);
  if (trailingRefMatch) {
    const refStart = caret - trailingRefMatch[1].length;
    const updated = before.slice(0, refStart) + rangeToken + after;
    inputEl.value = updated;
    el.formulaBarInput.value = updated;
    state.lastInsertedRefSpan = { start: refStart, end: refStart + rangeToken.length };
  } else {
    const updated = before + rangeToken + after;
    inputEl.value = updated;
    el.formulaBarInput.value = updated;
    state.lastInsertedRefSpan = { start: caret, end: caret + rangeToken.length };
  }

  inputEl.focus();
  inputEl.setSelectionRange(state.lastInsertedRefSpan.end, state.lastInsertedRefSpan.end);
  handleFormulaTextChange(inputEl);
}

