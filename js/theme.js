/* Runs before the page is drawn, so that dark mode does not flash. */
try {
  document.documentElement.dataset.theme = localStorage.getItem('falah.theme') || 'light';
} catch (e) {}
