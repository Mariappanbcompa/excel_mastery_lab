// =========================================================================
// 4. COORDINATE, RANGE & FORMULA SHIFTING HELPERS
// =========================================================================
function colIndexToLetter(index) {
  let letter = '';
  let temp = index;
  while (temp >= 0) {
    letter = String.fromCharCode((temp % 26) + 65) + letter;
    temp = Math.floor(temp / 26) - 1;
  }
  return letter;
}

function letterToColIndex(letters) {
  let col = 0;
  const up = letters.toUpperCase();
  for (let i = 0; i < up.length; i++) {
    col = col * 26 + (up.charCodeAt(i) - 64);
  }
  return col - 1;
}

function cellCoordsToA1(row, col) {
  return `${colIndexToLetter(col)}${row + 1}`;
}

function parseSingleRef(refStr) {
  const m = refStr.trim().match(/^(\$?)([A-Za-z]{1,3})(\$?)(\d{1,4})$/);
  if (!m) return null;
  return {
    absCol: m[1] === '$',
    col: letterToColIndex(m[2]),
    absRow: m[3] === '$',
    row: parseInt(m[4], 10) - 1
  };
}

function getNormalizedSelectionRect() {
  const a = state.selectionAnchor || state.selectedCell;
  const b = state.selectionEnd || state.selectedCell;
  return {
    rMin: Math.min(a.row, b.row),
    rMax: Math.max(a.row, b.row),
    cMin: Math.min(a.col, b.col),
    cMax: Math.max(a.col, b.col)
  };
}

function cloneGridMatrix(matrix) {
  return matrix.map((r) => [...r]);
}

function pushUndoSnapshot() {
  state.undoStack.push(cloneGridMatrix(state.rawGridData));
  if (state.undoStack.length > 50) state.undoStack.shift();
  state.redoStack = [];
}

function performUndo() {
  if (state.undoStack.length === 0) return;
  state.redoStack.push(cloneGridMatrix(state.rawGridData));
  const prev = state.undoStack.pop();
  initHyperFormulaWithData(prev);
  renderSpreadsheetGrid();
  showFeedback('info', 'Undid last action (Ctrl+Z).');
}

function performRedo() {
  if (state.redoStack.length === 0) return;
  state.undoStack.push(cloneGridMatrix(state.rawGridData));
  const next = state.redoStack.pop();
  initHyperFormulaWithData(next);
  renderSpreadsheetGrid();
  showFeedback('info', 'Redid action (Ctrl+Y).');
}

// Extract all A1 or A1:B5 references in a formula string with character spans
function extractAllReferenceRects(formulaStr) {
  if (!formulaStr || !formulaStr.startsWith('=')) return [];
  const results = [];
  const regex = /(\$?[A-Za-z]{1,3}\$?\d+)(?::(\$?[A-Za-z]{1,3}\$?\d+))?/g;
  let m;
  while ((m = regex.exec(formulaStr)) !== null) {
    const startPos = m.index;
    const endPos = m.index + m[0].length;
    const beforeChar = startPos > 0 ? formulaStr[startPos - 1] : '';
    const afterChar = endPos < formulaStr.length ? formulaStr[endPos] : '';
    if (/[A-Za-z0-9_"]/.test(beforeChar) || /[A-Za-z0-9_("]/.test(afterChar)) {
      continue;
    }
    const p1 = parseSingleRef(m[1]);
    const p2 = m[2] ? parseSingleRef(m[2]) : p1;
    if (!p1 || !p2) continue;

    results.push({
      token: m[0],
      start: startPos,
      end: endPos,
      p1,
      p2,
      rMin: Math.min(p1.row, p2.row),
      rMax: Math.max(p1.row, p2.row),
      cMin: Math.min(p1.col, p2.col),
      cMax: Math.max(p1.col, p2.col)
    });
  }
  return results;
}

function formatRectToRangeToken(rMin, rMax, cMin, cMax, p1 = {}, p2 = {}) {
  const c1Str = `${p1.absCol ? '$' : ''}${colIndexToLetter(cMin)}${p1.absRow ? '$' : ''}${rMin + 1}`;
  if (rMin === rMax && cMin === cMax) return c1Str;
  const c2Str = `${p2.absCol ? '$' : ''}${colIndexToLetter(cMax)}${p2.absRow ? '$' : ''}${rMax + 1}`;
  return `${c1Str}:${c2Str}`;
}

function replaceRefTokenAtSpan(formulaStr, start, end, newToken) {
  return formulaStr.slice(0, start) + newToken + formulaStr.slice(end);
}

// Shift relative cell references when copying/pasting or auto-filling formulas
function shiftFormulaReferences(formulaStr, rowDelta, colDelta) {
  if (!formulaStr || typeof formulaStr !== 'string' || !formulaStr.startsWith('=')) {
    return formulaStr;
  }
  const refs = extractAllReferenceRects(formulaStr);
  if (refs.length === 0) return formulaStr;

  let out = '';
  let cursor = 0;
  refs.forEach((ref) => {
    out += formulaStr.slice(cursor, ref.start);
    const nr1 = Math.max(0, ref.p1.absRow ? ref.p1.row : ref.p1.row + rowDelta);
    const nc1 = Math.max(0, ref.p1.absCol ? ref.p1.col : ref.p1.col + colDelta);
    const nr2 = Math.max(0, ref.p2.absRow ? ref.p2.row : ref.p2.row + rowDelta);
    const nc2 = Math.max(0, ref.p2.absCol ? ref.p2.col : ref.p2.col + colDelta);

    const c1Str = `${ref.p1.absCol ? '$' : ''}${colIndexToLetter(nc1)}${ref.p1.absRow ? '$' : ''}${nr1 + 1}`;
    const c2Str = `${ref.p2.absCol ? '$' : ''}${colIndexToLetter(nc2)}${ref.p2.absRow ? '$' : ''}${nr2 + 1}`;
    out += ref.token.includes(':') ? `${c1Str}:${c2Str}` : c1Str;
    cursor = ref.end;
  });
  out += formulaStr.slice(cursor);
  return out;
}

