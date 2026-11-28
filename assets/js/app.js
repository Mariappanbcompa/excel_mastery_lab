// =========================================================================
// 12. BOOTSTRAP ON WINDOW LOAD
// =========================================================================
window.onload = function () {
  if (typeof initDOM === 'function') {
    initDOM();
  }
  bindEvents();
  loadCurrentExercise();
};
