// =========================================================================
// 8. AUTO-FILL HANDLE & EXCEL KEYBOARD SHORTCUTS (COPY/PASTE/UNDO/REDO)
// =========================================================================
function applyAutoFillDrag(targetEndCell) {
  const srcRect = getNormalizedSelectionRect();
  const dstRMin = Math.min(srcRect.rMin, targetEndCell.row);
  const dstRMax = Math.max(srcRect.rMax, targetEndCell.row);
  const dstCMin = Math.min(srcRect.cMin, targetEndCell.col);
  const dstCMax = Math.max(srcRect.cMax, targetEndCell.col);

  if (
    dstRMin === srcRect.rMin &&
    dstRMax === srcRect.rMax &&
    dstCMin === srcRect.cMin &&
    dstCMax === srcRect.cMax
  ) {
    return;
  }

  pushUndoSnapshot();
  const srcHeight = srcRect.rMax - srcRect.rMin + 1;
  const srcWidth = srcRect.cMax - srcRect.cMin + 1;

  for (let r = dstRMin; r <= dstRMax; r++) {
    for (let c = dstCMin; c <= dstCMax; c++) {
      if (r >= srcRect.rMin && r <= srcRect.rMax && c >= srcRect.cMin && c <= srcRect.cMax) continue;
      const srcR = srcRect.rMin + (((r - srcRect.rMin) % srcHeight + srcHeight) % srcHeight);
      const srcC = srcRect.cMin + (((c - srcRect.cMin) % srcWidth + srcWidth) % srcWidth);
      const raw = getRawCellFormula(srcR, srcC);

      if (typeof raw === 'string' && raw.startsWith('=')) {
        setCellFormulaOrValue(r, c, shiftFormulaReferences(raw, r - srcR, c - srcC));
      } else if (typeof raw === 'number') {
        const step = (r - srcR) + (c - srcC);
        setCellFormulaOrValue(r, c, raw + step);
      } else {
        setCellFormulaOrValue(r, c, raw);
      }
    }
  }

  state.selectionAnchor = { row: dstRMin, col: dstCMin };
  state.selectionEnd = { row: dstRMax, col: dstCMax };
  renderSpreadsheetGrid();
}

function copySelectedCells(isCut = false) {
  const rect = getNormalizedSelectionRect();
  const matrix = [];
  for (let r = rect.rMin; r <= rect.rMax; r++) {
    const rowArr = [];
    for (let c = rect.cMin; c <= rect.cMax; c++) {
      rowArr.push(getRawCellFormula(r, c));
    }
    matrix.push(rowArr);
  }
  state.clipboardRange = { ...rect, isCut, matrix };
  renderSpreadsheetGrid();
}

function pasteClipboardCells() {
  if (!state.clipboardRange) return;
  pushUndoSnapshot();
  const clip = state.clipboardRange;
  const destStart = state.selectedCell;
  const rows = clip.matrix.length;
  const cols = clip.matrix[0].length;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const srcRaw = clip.matrix[r][c];
      const targetR = destStart.row + r;
      const targetC = destStart.col + c;
      const dRow = targetR - (clip.rMin + r);
      const dCol = targetC - (clip.cMin + c);

      if (typeof srcRaw === 'string' && srcRaw.startsWith('=')) {
        setCellFormulaOrValue(targetR, targetC, shiftFormulaReferences(srcRaw, dRow, dCol));
      } else {
        setCellFormulaOrValue(targetR, targetC, srcRaw);
      }
    }
  }

  if (clip.isCut) {
    for (let r = clip.rMin; r <= clip.rMax; r++) {
      for (let c = clip.cMin; c <= clip.cMax; c++) {
        const insideDest =
          r >= destStart.row &&
          r < destStart.row + rows &&
          c >= destStart.col &&
          c < destStart.col + cols;
        if (!insideDest) setCellFormulaOrValue(r, c, '');
      }
    }
  }

  // Clear dotted outline immediately after one-time paste
  state.clipboardRange = null;
  state.selectionAnchor = { row: destStart.row, col: destStart.col };
  state.selectionEnd = { row: destStart.row + rows - 1, col: destStart.col + cols - 1 };
  renderSpreadsheetGrid();
}

function clearSelectedRange() {
  const rect = getNormalizedSelectionRect();
  pushUndoSnapshot();
  for (let r = rect.rMin; r <= rect.rMax; r++) {
    for (let c = rect.cMin; c <= rect.cMax; c++) {
      setCellFormulaOrValue(r, c, '');
    }
  }
  renderSpreadsheetGrid();
}

