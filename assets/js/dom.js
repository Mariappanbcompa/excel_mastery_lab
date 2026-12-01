// =========================================================================
// 3. DOM REFERENCES
// =========================================================================
const el = {
<<<<<<< HEAD
  navHomeBtn: document.getElementById('navHomeBtn'),
  navLabBtn: document.getElementById('navLabBtn'),
  navHistoryBtn: document.getElementById('navHistoryBtn'),
  headerSearchWrap: document.getElementById('headerSearchWrap'),
  featureCardLabBtn: document.getElementById('featureCardLabBtn'),
  featureCardPracticeBtn: document.getElementById('featureCardPracticeBtn'),
  featureCardHistoryBtn: document.getElementById('featureCardHistoryBtn'),
  frontPageView: document.getElementById('frontPageView'),
  historyView: document.getElementById('historyView'),
  labWorkspaceView: document.getElementById('labWorkspaceView'),
  startLabBtn: document.getElementById('startLabBtn'),
  startLabLabel: document.getElementById('startLabLabel'),
  openHistoryFromHomeBtn: document.getElementById('openHistoryFromHomeBtn'),
  frontPageMasterySummary: document.getElementById('frontPageMasterySummary'),
  homeFormulaSearchInput: document.getElementById('homeFormulaSearchInput'),
  homeFormulaJumpBtn: document.getElementById('homeFormulaJumpBtn'),
  homeTierFilterTabs: document.getElementById('homeTierFilterTabs'),
  frontPageTierCards: document.getElementById('frontPageTierCards'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),
  historySummaryGrid: document.getElementById('historySummaryGrid'),
  historyTierFilter: document.getElementById('historyTierFilter'),
  historySearchInput: document.getElementById('historySearchInput'),
  historyListContainer: document.getElementById('historyListContainer'),

  headerProgressBadge: document.getElementById('headerProgressBadge'),
=======
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  tierTabsNav: document.getElementById('tierTabsNav'),
  progressCountText: document.getElementById('progressCountText'),
  progressBarFill: document.getElementById('progressBarFill'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),

  tierPillBadge: document.getElementById('tierPillBadge'),
<<<<<<< HEAD
  formulaSearchInput: document.getElementById('formulaSearchInput'),
  formulaQuickSelect: document.getElementById('formulaQuickSelect'),
=======
  categoryPillBadge: document.getElementById('categoryPillBadge'),
  solvedStatusBadge: document.getElementById('solvedStatusBadge'),
  formulaSearchInput: document.getElementById('formulaSearchInput'),
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  categorySelect: document.getElementById('categorySelect'),
  formulaChipsContainer: document.getElementById('formulaChipsContainer'),
  prevFormulaBtn: document.getElementById('prevFormulaBtn'),
  formulaIndexCounter: document.getElementById('formulaIndexCounter'),
  nextFormulaBtn: document.getElementById('nextFormulaBtn'),

  exerciseHeading: document.getElementById('exerciseHeading'),
  exerciseExplanation: document.getElementById('exerciseExplanation'),
  exerciseSyntaxCode: document.getElementById('exerciseSyntaxCode'),
  exerciseExampleCode: document.getElementById('exerciseExampleCode'),
<<<<<<< HEAD
=======
  targetCellBadge: document.getElementById('targetCellBadge'),
  exerciseTaskHtml: document.getElementById('exerciseTaskHtml'),
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557

  // 3-Stage Difficulty Switcher
  stageProgressBadge: document.getElementById('stageProgressBadge'),
  stageStatusText: document.getElementById('stageStatusText'),
  stageSwitcherNav: document.getElementById('stageSwitcherNav'),
  stageBtn1: document.getElementById('stageBtn1'),
  stageBtn2: document.getElementById('stageBtn2'),
  stageBtn3: document.getElementById('stageBtn3'),

<<<<<<< HEAD
  // Problem Statement & Step-by-Step Explanation
  problemStatementSection: document.getElementById('problemStatementSection'),
  problemTargetBadge: document.getElementById('problemTargetBadge'),
  problemStatementText: document.getElementById('problemStatementText'),
  problemExpectedRow: document.getElementById('problemExpectedRow'),
  problemExpectedOutcome: document.getElementById('problemExpectedOutcome'),
  stepExplanationSection: document.getElementById('stepExplanationSection'),
=======
  // Step-by-Step Explanation
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
  exerciseStepExplanation: document.getElementById('exerciseStepExplanation'),
  stepFormulaBadge: document.getElementById('stepFormulaBadge'),

  revealSolutionBtn: document.getElementById('revealSolutionBtn'),
  revealSolutionLabel: document.getElementById('revealSolutionLabel'),
  tryFormulaBtn: document.getElementById('tryFormulaBtn'),
  solutionRevealBox: document.getElementById('solutionRevealBox'),
  copySolutionBtn: document.getElementById('copySolutionBtn'),
  solutionFormulaText: document.getElementById('solutionFormulaText'),
  feedbackBanner: document.getElementById('feedbackBanner'),
  feedbackIcon: document.getElementById('feedbackIcon'),
  feedbackText: document.getElementById('feedbackText'),

  workbookTitleBadge: document.getElementById('workbookTitleBadge'),
  xlsxUploadInput: document.getElementById('xlsxUploadInput'),
  resetGridBtn: document.getElementById('resetGridBtn'),
  checkAnswerBtn: document.getElementById('checkAnswerBtn'),
  uploadedSheetTabsBar: document.getElementById('uploadedSheetTabsBar'),

  nameBoxCellRef: document.getElementById('nameBoxCellRef'),
  formulaCancelBtn: document.getElementById('formulaCancelBtn'),
  formulaCommitBtn: document.getElementById('formulaCommitBtn'),
  formulaBarInput: document.getElementById('formulaBarInput'),

  gridScrollContainer: document.getElementById('gridScrollContainer'),
  spreadsheetTable: document.getElementById('spreadsheetTable'),
  rangeOverlaysLayer: document.getElementById('rangeOverlaysLayer'),
  statusBarStats: document.getElementById('statusBarStats'),

  acPopup: document.getElementById('acPopup'),
  acList: document.getElementById('acList'),
  acDescription: document.getElementById('acDescription'),
  screenTipPopup: document.getElementById('screenTipPopup'),
  screenTipSyntax: document.getElementById('screenTipSyntax'),
  screenTipDesc: document.getElementById('screenTipDesc'),
  resultToastPopup: document.getElementById('resultToastPopup'),
  resultToastIconWrap: document.getElementById('resultToastIconWrap'),
  resultToastIcon: document.getElementById('resultToastIcon'),
  resultToastTitle: document.getElementById('resultToastTitle'),
  resultToastBody: document.getElementById('resultToastBody'),
  resultToastActions: document.getElementById('resultToastActions'),
  closeResultToastBtn: document.getElementById('closeResultToastBtn'),
  toastNextStageBtn: document.getElementById('toastNextStageBtn'),
  toastNextFormulaBtn: document.getElementById('toastNextFormulaBtn')
};

function initDOM() {
  for (const key of Object.keys(el)) {
    el[key] = document.getElementById(key);
  }
}
