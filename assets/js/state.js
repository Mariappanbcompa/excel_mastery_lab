// =========================================================================
// 2. APPLICATION STATE & UNDO/REDO HISTORY
// =========================================================================

function getProgressStorageKey() {
  if (typeof window !== 'undefined' && window.__FORMULA_LAB_UID) {
    return `excel_mastery_lab_progress_v1_${window.__FORMULA_LAB_UID}`;
  }
  return 'excel_mastery_lab_progress_v1';
}

const state = {
  currentView: 'home', // 'home' | 'lab' | 'history'
  activeTier: 'Basic',
  activeCategory: 'All',
  searchQuery: '',
  activeExerciseId: 'SUM',
  activeStage: 1, // 1: Normal, 2: Medium, 3: Hard
  completedStages: new Set(), // Set of 'FORMULA_STAGE' e.g. 'SUM_1', 'SUM_2'
  completedIds: new Set(),

completionHistory: [], // [{ key, formulaId, stage, tier, timestamp }]
  weakSpots: new Set(), // Set of 'FORMULA_STAGE' with prior incorrect attempts
  historyTierFilter: 'All',
  historySearchQuery: '',
  homeTierFilter: 'All',
  lastVisited: null, // { tier, exerciseId, stage }

  selectedCell: { row: 5, col: 2 },
  selectionAnchor: { row: 5, col: 2 },
  selectionEnd: { row: 5, col: 2 },
  isSelectingCells: false,

  editingCell: null,
  isEditingFormulaBar: false,
  preEditRawValue: '',
  activeFormulaInputEl: null,

  // Autocomplete state
  acMatches: [],
  acSelectedIndex: 0,
  acTokenStart: -1,
  acTokenEnd: -1,

  // Formula range pointing / dragging / resizing state
  isFormulaPointDragging: false,
  formulaPointAnchor: null,
  lastInsertedRefSpan: null,
  activeRefManip: null, // { mode: 'move'|'resize', refIndex, anchorCorner, startCell, origRect }

  // Bottom-right fill handle dragging state
  isAutoFillDragging: false,
  autoFillPreviewEnd: null,

  // Clipboard state (one-time copy/paste)
  clipboardRange: null, // { rMin, rMax, cMin, cMax, isCut, matrix }

  // Undo / Redo stacks
  undoStack: [],
  redoStack: [],

  // Engine & Workbook data
  hfInstance: null,
  rawGridData: [],
  isCustomWorkbookMode: false,
  customWorkbook: null,
  customSheetNames: [],
  activeCustomSheet: null
};

function loadPersistedProgress() {
  state.completedStages = new Set();
  state.completedIds = new Set();
  state.completionHistory = [];
  state.weakSpots = new Set();
  state.lastVisited = null;
  try {
    if (typeof localStorage === 'undefined') return;
    const raw = localStorage.getItem(getProgressStorageKey());
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.completedStages)) {
      state.completedStages = new Set(parsed.completedStages);
    }
    if (Array.isArray(parsed.completionHistory)) {
      state.completionHistory = parsed.completionHistory;
    }
    if (Array.isArray(parsed.weakSpots)) {
      state.weakSpots = new Set(parsed.weakSpots);
    }
    if (parsed.lastVisited && parsed.lastVisited.exerciseId) {
      state.lastVisited = parsed.lastVisited;
    }
    state.completedIds = new Set();
    if (typeof ALL_EXERCISES !== 'undefined') {
      ALL_EXERCISES.forEach((ex) => {
        if ([1, 2, 3].every((s) => state.completedStages.has(`${ex.id}_${s}`))) {
          state.completedIds.add(ex.id);
        }
      });
    }
  } catch (e) {
    /* ignore storage errors */
  }
}

function savePersistedProgress() {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      getProgressStorageKey(),
      JSON.stringify({
        completedStages: Array.from(state.completedStages),
        completionHistory: state.completionHistory,
        weakSpots: Array.from(state.weakSpots),
        lastVisited: state.lastVisited
      })
    );
  } catch (e) {
    /* ignore storage errors */
  }
}

function clearPersistedProgress() {
  state.completedStages.clear();
  state.completedIds.clear();
  state.completionHistory = [];
  state.weakSpots.clear();
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(getProgressStorageKey());
    }
  } catch (e) {
    /* ignore storage errors */
  }
}
