// =========================================================================
// 12. BOOTSTRAP ON WINDOW LOAD
// =========================================================================
window.onload = function () {
  if (typeof initDOM === 'function') {
    initDOM();
  }
<<<<<<< HEAD
  if (typeof loadPersistedProgress === 'function') {
    loadPersistedProgress();
  }
  bindEvents();
  loadCurrentExercise();
  if (typeof setActiveView === 'function') {
    setActiveView('home');
  }
=======
  bindEvents();
  loadCurrentExercise();
>>>>>>> 59469201a5ebb3bd552bc2fe42bdbe8f5b910557
};
