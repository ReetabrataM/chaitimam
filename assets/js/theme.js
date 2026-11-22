// Initialize theme before DOM renders to prevent flash of unstyled theme
(function() {
  try {
    var root = document.documentElement;
    root.classList.add('js');
    var savedTheme = localStorage.getItem('tpa-theme');
    // Default to 'light' mode
    var theme = savedTheme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
