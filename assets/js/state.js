// =========================================================================
// 2. APPLICATION STATE & UNDO/REDO HISTORY
// =========================================================================
const state = {
  activeTier: 'Basic',
  activeCategory: 'All',
  searchQuery: '',
  activeExerciseId: 'SUM',
  activeStage: 1, // 1: Normal, 2: Medium, 3: Hard
  completedStages: new Set(), // Set of 'FORMULA_STAGE' e.g. 'SUM_1', 'SUM_2'
  completedIds: new Set(),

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
