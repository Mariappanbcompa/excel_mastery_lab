// =========================================================================
// 12. BOOTSTRAP ON WINDOW LOAD & REACT PORTAL MOUNT HOOK
// =========================================================================
let __formulaLabEventsBound = false;

window.mountFormulaLab = function (uid, onStagePassed) {
  window.__FORMULA_LAB_UID = uid || null;
  window.__onFormulaLabStagePassed = typeof onStagePassed === 'function' ? onStagePassed : null;

  if (typeof initDOM === 'function') {
    initDOM();
  }
  if (typeof loadPersistedProgress === 'function') {
    loadPersistedProgress();
  }
  if (!__formulaLabEventsBound && typeof bindEvents === 'function') {
    bindEvents();
    __formulaLabEventsBound = true;
  }
  if (typeof loadCurrentExercise === 'function') {
    loadCurrentExercise();
  }
  if (typeof setActiveView === 'function') {
    setActiveView('home');
  }
};

window.onload = function () {
  // Only auto-mount in standalone mode if #frontPageView is already in the DOM
  if (document.getElementById('frontPageView')) {
    window.mountFormulaLab(window.__FORMULA_LAB_UID || null, window.__onFormulaLabStagePassed || null);
  }
};
