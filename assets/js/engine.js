// =========================================================================
// 5. HYPERFORMULA ENGINE + EXCEL 365 POLYFILLS
// =========================================================================
function extractRangeMatrix(rangeToken) {
  const parts = rangeToken.trim().split(':');
  const start = parseSingleRef(parts[0]);
  if (!start) return null;
  const end = parts[1] ? parseSingleRef(parts[1]) : start;
  if (!end) return null;

  const rMin = Math.min(start.row, end.row);
  const rMax = Math.max(start.row, end.row);
  const cMin = Math.min(start.col, end.col);
  const cMax = Math.max(start.col, end.col);

  const matrix = [];
  for (let r = rMin; r <= rMax; r++) {
    const rowVals = [];
    for (let c = cMin; c <= cMax; c++) {
      rowVals.push(getEvaluatedCellValue(r, c));
    }
    matrix.push(rowVals);
  }
  return matrix;
}

function splitTopLevelArgs(argString) {
  const args = [];
  let depth = 0;
  let inQuotes = false;
  let current = '';
  for (let i = 0; i < argString.length; i++) {
    const ch = argString[i];
    if (ch === '"') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim() !== '') args.push(current.trim());
  return args;
}

function resolveScalarArg(expr) {
  if (expr == null) return '';
  const t = String(expr).trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1);
  }
  if (t.toUpperCase() === 'TRUE') return true;
  if (t.toUpperCase() === 'FALSE') return false;
  if (!isNaN(Number(t)) && t !== '') return Number(t);

  const ref = parseSingleRef(t);
  if (ref) return getEvaluatedCellValue(ref.row, ref.col);

  // Direct helper evaluation for COUNTA / COUNT / MATCH in offsets
  const countaMatch = t.match(/^COUNTA\s*\(\s*([$]?[A-Za-z]{1,3}\$?\d+:\$?[A-Za-z]{1,3}\$?\d+)\s*\)\s*([+-]\s*\d+)?$/i);
  if (countaMatch) {
    const vals = (extractRangeMatrix(countaMatch[1]) || []).flat();
    const count = vals.filter((v) => v !== '' && v !== null && v !== undefined).length;
    const offsetNum = countaMatch[2] ? parseInt(countaMatch[2].replace(/\s+/g, ''), 10) : 0;
    return count + offsetNum;
  }

  const countMatch = t.match(/^COUNT\s*\(\s*([$]?[A-Za-z]{1,3}\$?\d+:\$?[A-Za-z]{1,3}\$?\d+)\s*\)\s*([+-]\s*\d+)?$/i);
  if (countMatch) {
    const vals = (extractRangeMatrix(countMatch[1]) || []).flat();
    const count = vals.filter((v) => typeof v === 'number' || (!isNaN(Number(v)) && v !== '')).length;
    const offsetNum = countMatch[2] ? parseInt(countMatch[2].replace(/\s+/g, ''), 10) : 0;
    return count + offsetNum;
  }

  const matchFnMatch = t.match(/^MATCH\s*\(\s*(.+?)\s*,\s*([$]?[A-Za-z]{1,3}\$?\d+:\$?[A-Za-z]{1,3}\$?\d+)\s*,\s*([01-]+)\s*\)$/i);
  if (matchFnMatch) {
    const needle = resolveScalarArg(matchFnMatch[1]);
    const haystack = (extractRangeMatrix(matchFnMatch[2]) || []).flat();
    const foundIdx = haystack.findIndex((v) => String(v).trim().toLowerCase() === String(needle).trim().toLowerCase());
    return foundIdx !== -1 ? foundIdx + 1 : '#N/A';
  }

  if (state.hfInstance && typeof state.hfInstance.calculateFormula === 'function') {
    try {
      const res = state.hfInstance.calculateFormula(`=${t}`, 0);
      if (res !== undefined && res !== null) {
        if (typeof res === 'object' && res.value !== undefined) return res.value;
        if (typeof res !== 'object') return res;
      }
    } catch (e) { /* ignore */ }
  }
  return t;
}

function resolveOffsetInExpression(rawExpr) {
  let expr = rawExpr;
  let safety = 10;
  while (safety-- > 0) {
    const match = expr.match(/\bOFFSET\s*\(/i);
    if (!match) break;
    const startIdx = match.index;
    const openParen = startIdx + match[0].length - 1;
    let depth = 1;
    let closeParen = -1;
    let inQuotes = false;
    for (let i = openParen + 1; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '"') inQuotes = !inQuotes;
      if (!inQuotes) {
        if (ch === '(') depth++;
        else if (ch === ')') {
          depth--;
          if (depth === 0) {
            closeParen = i;
            break;
          }
        }
      }
    }
    if (closeParen === -1) break;

    const innerArgsStr = expr.substring(openParen + 1, closeParen);
    const args = splitTopLevelArgs(innerArgsStr);
    if (args.length < 3) break;

    const anchor = parseSingleRef(args[0].trim());
    if (!anchor) break;

    const rowOffsetVal = resolveScalarArg(args[1]);
    const colOffsetVal = resolveScalarArg(args[2]);
    const heightVal = args[3] !== undefined ? resolveScalarArg(args[3]) : 1;
    const widthVal = args[4] !== undefined ? resolveScalarArg(args[4]) : 1;

    const rowOffset = Math.round(Number(rowOffsetVal)) || 0;
    const colOffset = Math.round(Number(colOffsetVal)) || 0;
    const height = Math.max(1, Math.round(Number(heightVal)) || 1);
    const width = Math.max(1, Math.round(Number(widthVal)) || 1);

    const startRow = anchor.row + rowOffset;
    const startCol = anchor.col + colOffset;
    const endRow = startRow + height - 1;
    const endCol = startCol + width - 1;

    const startA1 = cellCoordsToA1(startRow, startCol);
    const endA1 = cellCoordsToA1(endRow, endCol);
    const resolvedRange = (height === 1 && width === 1) ? startA1 : `${startA1}:${endA1}`;

    expr = expr.substring(0, startIdx) + resolvedRange + expr.substring(closeParen + 1);
  }
  return expr;
}

function resolveIndirectInExpression(rawExpr) {
  let expr = rawExpr;
  let safety = 10;
  while (safety-- > 0) {
    const match = expr.match(/\bINDIRECT\s*\(/i);
    if (!match) break;
    const startIdx = match.index;
    const openParen = startIdx + match[0].length - 1;
    let depth = 1;
    let closeParen = -1;
    let inQuotes = false;
    for (let i = openParen + 1; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '"') inQuotes = !inQuotes;
      if (!inQuotes) {
        if (ch === '(') depth++;
        else if (ch === ')') {
          depth--;
          if (depth === 0) {
            closeParen = i;
            break;
          }
        }
      }
    }
    if (closeParen === -1) break;

    const innerArgsStr = expr.substring(openParen + 1, closeParen).trim();
    let targetRefStr = '';

    const addrMatch = innerArgsStr.match(/^ADDRESS\s*\((.*)\)$/i);
    if (addrMatch) {
      const addrArgs = splitTopLevelArgs(addrMatch[1]);
      const rowNum = Math.round(Number(resolveScalarArg(addrArgs[0])));
      const colNum = Math.round(Number(resolveScalarArg(addrArgs[1])));
      const absNum = addrArgs[2] !== undefined ? Math.round(Number(resolveScalarArg(addrArgs[2]))) : 1;
      const colLetter = colIndexToLetter(colNum - 1);
      if (absNum === 1) targetRefStr = `$${colLetter}$${rowNum}`;
      else if (absNum === 2) targetRefStr = `${colLetter}$${rowNum}`;
      else if (absNum === 3) targetRefStr = `$${colLetter}${rowNum}`;
      else targetRefStr = `${colLetter}${rowNum}`;
    } else {
      targetRefStr = String(resolveScalarArg(innerArgsStr)).trim();
      if ((targetRefStr.startsWith('"') && targetRefStr.endsWith('"')) || (targetRefStr.startsWith("'") && targetRefStr.endsWith("'"))) {
        targetRefStr = targetRefStr.slice(1, -1);
      }
    }

    expr = expr.substring(0, startIdx) + targetRefStr + expr.substring(closeParen + 1);
  }
  return expr;
}

function spillMatrixIntoGrid(startRow, startCol, matrix, triggerRawFormula) {
  if (!matrix || !matrix.length) return;
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      const targetR = startRow + r;
      const targetC = startCol + c;
      while (state.rawGridData.length <= targetR) state.rawGridData.push([]);
      while (state.rawGridData[targetR].length <= targetC) state.rawGridData[targetR].push('');

      const val = matrix[r][c];
      state.rawGridData[targetR][targetC] = r === 0 && c === 0 ? triggerRawFormula : val;
      try {
        state.hfInstance.setCellContents({ sheet: 0, row: targetR, col: targetC }, [[val]]);
      } catch (e) { /* ignore */ }
    }
  }
}

function tryEvaluateExcel365Polyfill(row, col, rawFormula) {
  const trimmed = rawFormula.trim();
  if (!trimmed.startsWith('=')) return false;

  let normalized = trimmed
    .replace(/=TEXTTOSPLIT\s*\(/gi, '=TEXTSPLIT(')
    .replace(/=NETWORKINGDAYS\s*\(/gi, '=NETWORKDAYS(')
    .replace(/=MINIF\s*\(/gi, '=MINIFS(');

  // Pre-process OFFSET(...) into concrete cell/range references
  normalized = resolveOffsetInExpression(normalized);

  // Pre-process INDIRECT(...) into concrete cell/range references
  normalized = resolveIndirectInExpression(normalized);

  // Pre-process INFO("recalc") in compound expressions
  if (/INFO\s*\(\s*["']recalc["']\s*\)/i.test(normalized)) {
    normalized = normalized.replace(/INFO\s*\(\s*["']recalc["']\s*\)/gi, '"Automatic"');
  }

  // Pre-process CELL("address", ...) in expressions
  const cellMatch = normalized.match(/CELL\s*\(\s*["']address["']\s*,\s*([$]?[A-Za-z]{1,3}[$]?\d+)\s*\)/i);
  if (cellMatch) {
    const targetRef = parseSingleRef(cellMatch[1]);
    const addr = targetRef ? `$${colIndexToLetter(targetRef.col)}$${targetRef.row + 1}` : '$F$7';
    normalized = normalized.replace(/CELL\s*\(\s*["']address["']\s*,\s*[$]?[A-Za-z]{1,3}[$]?\d+\s*\)/gi, `"${addr}"`);
  }

  // Pre-process NUMBERVALUE(ref, dec, grp) in compound arithmetic e.g. NUMBERVALUE(B2, ",", ".") * 1.18
  const nvMatch = normalized.match(/NUMBERVALUE\s*\(\s*([A-Za-z0-9$]+)\s*,\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']\s*\)/i);
  if (nvMatch) {
    const cellVal = resolveScalarArg(nvMatch[1]);
    const decSep = nvMatch[2];
    const grpSep = nvMatch[3];
    let numStr = String(cellVal).trim();
    if (grpSep) numStr = numStr.split(grpSep).join('');
    if (decSep && decSep !== '.') numStr = numStr.replace(decSep, '.');
    const parsedNum = Number(numStr);
    if (!isNaN(parsedNum)) {
      normalized = normalized.replace(nvMatch[0], String(parsedNum));
    }
  }

  // Check if normalized is a standalone direct range e.g. =B5:B7 (from standalone OFFSET)
  const directRangeMatch = normalized.match(/^=([$]?[A-Za-z]{1,3}\$?\d+):([$]?[A-Za-z]{1,3}\$?\d+)$/);
  if (directRangeMatch) {
    const mat = extractRangeMatrix(normalized.slice(1));
    if (mat) {
      spillMatrixIntoGrid(row, col, mat, trimmed);
      return true;
    }
  }

  // If the normalized string changed (e.g. OFFSET, INDIRECT, INFO, CELL, NUMBERVALUE pre-processed) and is ready for HF
  if (normalized !== trimmed) {
    try {
      while (state.rawGridData.length <= row) state.rawGridData.push([]);
      while (state.rawGridData[row].length <= col) state.rawGridData[row].push('');
      state.rawGridData[row][col] = trimmed;
      state.hfInstance.setCellContents({ sheet: 0, row, col }, [[normalized]]);
      return true;
    } catch (e) { /* continue to direct polyfills */ }
  }

  const fnMatch = normalized.match(/^=([A-Za-z][A-Za-z0-9.]*)\((.*)\)$/);
  if (!fnMatch) {
    return false;
  }

  const fnName = fnMatch[1].toUpperCase();
  const args = splitTopLevelArgs(fnMatch[2]);

  try {
    if (fnName === 'XLOOKUP' && args.length >= 3) {
      const lookupVal = resolveScalarArg(args[0]);
      const lookupArr = (extractRangeMatrix(args[1]) || []).flat();
      const returnMat = extractRangeMatrix(args[2]) || [];
      const ifNotFound = args[3] !== undefined ? resolveScalarArg(args[3]) : '#N/A';
      const foundIdx = lookupArr.findIndex((v) => String(v).trim().toLowerCase() === String(lookupVal).trim().toLowerCase());
      spillMatrixIntoGrid(row, col, foundIdx === -1 ? [[ifNotFound]] : [returnMat[foundIdx] || [ifNotFound]], trimmed);
      return true;
    }
    if (fnName === 'FILTER' && args.length >= 2) {
      const srcMat = extractRangeMatrix(args[0]) || [];
      const condExpr = args[1].trim();
      const ifNotFound = args[2] !== undefined ? resolveScalarArg(args[2]) : '#CALC!';

      // Split into clauses by * (AND conditions) e.g. "(G2:G6=\"Paid\")*(F2:F6>=6000)" or "F2:F6>=6000"
      const rawClauses = [];
      let cDepth = 0;
      let cQuotes = false;
      let curClause = '';
      for (let i = 0; i < condExpr.length; i++) {
        const ch = condExpr[i];
        if (ch === '"') cQuotes = !cQuotes;
        if (!cQuotes) {
          if (ch === '(') cDepth++;
          else if (ch === ')') cDepth--;
          else if (ch === '*' && cDepth === 0) {
            rawClauses.push(curClause.trim());
            curClause = '';
            continue;
          }
        }
        curClause += ch;
      }
      if (curClause.trim()) rawClauses.push(curClause.trim());

      const parsedClauses = [];
      for (let raw of rawClauses) {
        let cleaned = raw.trim();
        while (cleaned.startsWith('(') && cleaned.endsWith(')')) {
          cleaned = cleaned.slice(1, -1).trim();
        }
        const m = cleaned.match(/^(\$?[A-Za-z]{1,3}\$?\d+:\$?[A-Za-z]{1,3}\$?\d+)\s*(>=|<=|<>|=|>|<)\s*(.+)$/);
        if (m) {
          parsedClauses.push({
            rangeVals: (extractRangeMatrix(m[1]) || []).flat(),
            op: m[2],
            rhs: resolveScalarArg(m[3])
          });
        }
      }

      if (parsedClauses.length > 0) {
        const filtered = srcMat.filter((_, i) => {
          return parsedClauses.every(({ rangeVals, op, rhs }) => {
            const lhs = rangeVals[i];
            if (op === '>=') return Number(lhs) >= Number(rhs);
            if (op === '<=') return Number(lhs) <= Number(rhs);
            if (op === '>') return Number(lhs) > Number(rhs);
            if (op === '<') return Number(lhs) < Number(rhs);
            if (op === '<>') return String(lhs).trim().toLowerCase() !== String(rhs).trim().toLowerCase();
            return String(lhs).trim().toLowerCase() === String(rhs).trim().toLowerCase();
          });
        });
        spillMatrixIntoGrid(row, col, filtered.length ? filtered : [[ifNotFound]], trimmed);
        return true;
      }
    }
    if (fnName === 'TEXTSPLIT' && args.length >= 2) {
      const text = String(resolveScalarArg(args[0]));
      const colDelim = String(resolveScalarArg(args[1]));
      const mat = [text.split(colDelim).map((t) => (!isNaN(Number(t)) && t.trim() !== '' ? Number(t) : t))];
      spillMatrixIntoGrid(row, col, mat, trimmed);
      return true;
    }
    if (fnName === 'TEXTBEFORE' && args.length >= 2) {
      const text = String(resolveScalarArg(args[0]));
      const delim = String(resolveScalarArg(args[1]));
      const idx = text.indexOf(delim);
      spillMatrixIntoGrid(row, col, [[idx === -1 ? text : text.slice(0, idx)]], trimmed);
      return true;
    }
    if (fnName === 'TEXTAFTER' && args.length >= 2) {
      const text = String(resolveScalarArg(args[0]));
      const delim = String(resolveScalarArg(args[1]));
      const idx = text.indexOf(delim);
      spillMatrixIntoGrid(row, col, [[idx === -1 ? '' : text.slice(idx + delim.length)]], trimmed);
      return true;
    }
    if (fnName === 'TEXTJOIN' && args.length >= 3) {
      const delim = String(resolveScalarArg(args[0]));
      const ignoreEmpty = Boolean(resolveScalarArg(args[1]));
      const items = [];
      for (let i = 2; i < args.length; i++) {
        const mat = extractRangeMatrix(args[i]);
        if (mat) items.push(...mat.flat());
        else items.push(resolveScalarArg(args[i]));
      }
      const cleaned = items.map((v) => (v == null ? '' : String(v))).filter((s) => (!ignoreEmpty ? true : s.trim() !== ''));
      spillMatrixIntoGrid(row, col, [[cleaned.join(delim)]], trimmed);
      return true;
    }
    if (fnName === 'HSTACK' && args.length >= 1) {
      const matrices = args.map((a) => extractRangeMatrix(a) || [[resolveScalarArg(a)]]);
      const maxRows = Math.max(...matrices.map((m) => m.length));
      const stacked = [];
      for (let r = 0; r < maxRows; r++) {
        let rowCombined = [];
        matrices.forEach((m) => { rowCombined = rowCombined.concat(m[r] || new Array(m[0].length).fill('')); });
        stacked.push(rowCombined);
      }
      spillMatrixIntoGrid(row, col, stacked, trimmed);
      return true;
    }
    if (fnName === 'VSTACK' && args.length >= 1) {
      const matrices = args.map((a) => extractRangeMatrix(a) || [[resolveScalarArg(a)]]);
      spillMatrixIntoGrid(row, col, matrices.flat(), trimmed);
      return true;
    }
    if (fnName === 'TOCOLS' && args.length >= 1) {
      const mat = extractRangeMatrix(args[0]) || [[resolveScalarArg(args[0])]];
      spillMatrixIntoGrid(row, col, mat.flat().map((v) => [v]), trimmed);
      return true;
    }
    if (fnName === 'TOROWS' && args.length >= 1) {
      const mat = extractRangeMatrix(args[0]) || [[resolveScalarArg(args[0])]];
      spillMatrixIntoGrid(row, col, [mat.flat()], trimmed);
      return true;
    }
    if (fnName === 'CHOOSECOLS' && args.length >= 2) {
      const mat = extractRangeMatrix(args[0]) || [];
      const colIndices = args.slice(1).map((a) => Number(resolveScalarArg(a)));
      const out = mat.map((r) => colIndices.map((ci) => r[ci < 0 ? r.length + ci : ci - 1] ?? '#VALUE!'));
      spillMatrixIntoGrid(row, col, out, trimmed);
      return true;
    }
    if (fnName === 'CHOOSEROWS' && args.length >= 2) {
      const mat = extractRangeMatrix(args[0]) || [];
      const rowIndices = args.slice(1).map((a) => Number(resolveScalarArg(a)));
      const out = rowIndices.map((ri) => mat[ri < 0 ? mat.length + ri : ri - 1] || ['#VALUE!']);
      spillMatrixIntoGrid(row, col, out, trimmed);
      return true;
    }
    if (fnName === 'ARRAYTOTEXT' && args.length >= 1) {
      let items = [];
      const innerExpr = args[0].trim();
      if (/^FILTER\s*\(/i.test(innerExpr)) {
        const filterMatch = innerExpr.match(/^FILTER\s*\(\s*([^,]+)\s*,\s*(.+)\)$/i);
        if (filterMatch) {
          const srcMat = extractRangeMatrix(filterMatch[1]) || [];
          const condMatch = filterMatch[2].match(/^(\$?[A-Za-z]{1,3}\$?\d+:\$?[A-Za-z]{1,3}\$?\d+)\s*(>=|<=|<>|=|>|<)\s*(.+)$/);
          if (condMatch) {
            const condVals = (extractRangeMatrix(condMatch[1]) || []).flat();
            const op = condMatch[2];
            const rhs = resolveScalarArg(condMatch[3]);
            items = srcMat.filter((_, i) => {
              const lhs = condVals[i];
              if (op === '>=') return Number(lhs) >= Number(rhs);
              if (op === '<=') return Number(lhs) <= Number(rhs);
              if (op === '>') return Number(lhs) > Number(rhs);
              if (op === '<') return Number(lhs) < Number(rhs);
              if (op === '<>') return String(lhs).toLowerCase() !== String(rhs).toLowerCase();
              return String(lhs).toLowerCase() === String(rhs).toLowerCase();
            }).flat();
          }
        }
      } else {
        const mat = extractRangeMatrix(args[0]) || [[resolveScalarArg(args[0])]];
        items = mat.flat();
      }
      spillMatrixIntoGrid(row, col, [[items.join(', ')]], trimmed);
      return true;
    }
    if (fnName === 'RANDARRAY') {
      const rows = args[0] !== undefined ? Number(resolveScalarArg(args[0])) : 1;
      const cols = args[1] !== undefined ? Number(resolveScalarArg(args[1])) : 1;
      const min = args[2] !== undefined ? Number(resolveScalarArg(args[2])) : 0;
      const max = args[3] !== undefined ? Number(resolveScalarArg(args[3])) : 1;
      const whole = args[4] !== undefined ? Boolean(resolveScalarArg(args[4])) : false;
      const mat = [];
      for (let r = 0; r < rows; r++) {
        const rowArr = [];
        for (let c = 0; c < cols; c++) {
          const rnd = Math.random() * (max - min) + min;
          rowArr.push(whole ? Math.floor(Math.random() * (max - min + 1)) + min : Number(rnd.toFixed(4)));
        }
        mat.push(rowArr);
      }
      spillMatrixIntoGrid(row, col, mat, trimmed);
      return true;
    }
    if (fnName === 'FORMULATEXT' && args.length >= 1) {
      const ref = parseSingleRef(args[0]);
      const fText = ref ? String(getRawCellFormula(ref.row, ref.col) || '') : '#N/A';
      spillMatrixIntoGrid(row, col, [[fText.startsWith('=') ? fText : '#N/A']], trimmed);
      return true;
    }
    if (fnName === 'ISNONTEXT' && args.length >= 1) {
      const val = resolveScalarArg(args[0]);
      spillMatrixIntoGrid(row, col, [[typeof val !== 'string' || val === '']], trimmed);
      return true;
    }
    if (fnName === 'UNICODE' && args.length >= 1) {
      const str = String(resolveScalarArg(args[0]));
      spillMatrixIntoGrid(row, col, [[str.length ? str.codePointAt(0) : '#VALUE!']], trimmed);
      return true;
    }
    if (fnName === 'UNICHAR' && args.length >= 1) {
      const code = Number(resolveScalarArg(args[0]));
      spillMatrixIntoGrid(row, col, [[String.fromCodePoint(code)]], trimmed);
      return true;
    }
    if (fnName === 'NUMBERVALUE' && args.length >= 1) {
      let txt = String(resolveScalarArg(args[0])).trim();
      const decSep = args[1] !== undefined ? String(resolveScalarArg(args[1])) : '.';
      const grpSep = args[2] !== undefined ? String(resolveScalarArg(args[2])) : ',';
      if (grpSep) txt = txt.split(grpSep).join('');
      if (decSep && decSep !== '.') txt = txt.replace(decSep, '.');
      spillMatrixIntoGrid(row, col, [[Number(txt)]], trimmed);
      return true;
    }
    if (fnName === 'CELL' && args.length >= 1) {
      const infoType = String(resolveScalarArg(args[0])).toLowerCase();
      const ref = args[1] ? parseSingleRef(args[1]) : state.selectedCell;
      let out = '';
      if (infoType === 'address' && ref) out = `$${colIndexToLetter(ref.col)}$${ref.row + 1}`;
      else if (infoType === 'row' && ref) out = ref.row + 1;
      else if (infoType === 'col' && ref) out = ref.col + 1;
      else out = 'v';
      spillMatrixIntoGrid(row, col, [[out]], trimmed);
      return true;
    }
    if (fnName === 'INFO' && args.length >= 1) {
      const typeTxt = String(resolveScalarArg(args[0])).toLowerCase();
      const map = { recalc: 'Automatic', system: 'pcdos', osversion: 'Web Browser Excel Engine', numfile: 1 };
      spillMatrixIntoGrid(row, col, [[map[typeTxt] !== undefined ? map[typeTxt] : 'Excel 365 Web']], trimmed);
      return true;
    }
  } catch (e) {
    console.warn('Polyfill fallback:', e);
  }
  return false;
}

function initHyperFormulaWithData(matrix) {
  if (state.hfInstance) {
    try { state.hfInstance.destroy(); } catch (e) { /* ignore */ }
  }
  state.rawGridData = cloneGridMatrix(matrix);
  state.hfInstance = HyperFormula.buildFromArray(state.rawGridData, { licenseKey: 'gpl-v3' });
}

function setCellFormulaOrValue(row, col, rawInput) {
  while (state.rawGridData.length <= row) state.rawGridData.push([]);
  while (state.rawGridData[row].length <= col) state.rawGridData[row].push('');

  let parsed = rawInput;
  if (typeof rawInput === 'string') {
    const trimmed = rawInput.trim();
    if (trimmed.startsWith('=')) {
      if (tryEvaluateExcel365Polyfill(row, col, trimmed)) return;
      parsed = trimmed;
    } else if (trimmed !== '' && !isNaN(Number(trimmed))) {
      parsed = Number(trimmed);
    } else {
      parsed = trimmed;
    }
  }

  state.rawGridData[row][col] = parsed;
  try {
    state.hfInstance.setCellContents({ sheet: 0, row, col }, [[parsed]]);
  } catch (err) {
    console.warn('HyperFormula setCellContents error:', err);
  }
}

function getEvaluatedCellValue(row, col) {
  if (state.hfInstance) {
    try {
      const val = state.hfInstance.getCellValue({ sheet: 0, row, col });
      if (val !== null && val !== undefined) return val;
    } catch (e) { /* ignore */ }
  }
  const raw = state.rawGridData[row]?.[col];
  return raw === null || raw === undefined ? '' : raw;
}

function getRawCellFormula(row, col) {
  const stored = state.rawGridData[row]?.[col];
  if (typeof stored === 'string' && stored.startsWith('=')) return stored;
  if (!state.hfInstance) return '';
  try {
    const f = state.hfInstance.getCellFormula({ sheet: 0, row, col });
    if (f !== undefined && f !== null) return f;
  } catch (e) { /* ignore */ }
  return stored ?? '';
}
