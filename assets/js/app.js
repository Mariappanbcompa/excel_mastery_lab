// =========================================================================
// 12. BOOTSTRAP ON WINDOW LOAD
// =========================================================================
window.onload = function () {
  if (typeof initDOM === 'function') {
    initDOM();
  }
  if (typeof loadPersistedProgress === 'function') {
    loadPersistedProgress();
  }
  bindEvents();
  loadCurrentExercise();
  if (typeof setActiveView === 'function') {
    setActiveView('home');
  }
};
