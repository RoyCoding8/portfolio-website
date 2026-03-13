const STORAGE_KEY = 'portfolio-theme';

function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function syncButton(button, theme) {
  const nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  button.setAttribute('aria-label', nextLabel);
  button.setAttribute('title', nextLabel);
  button.setAttribute('aria-pressed', String(theme === 'dark'));

  const sun = button.querySelector('[data-icon="sun"]');
  const moon = button.querySelector('[data-icon="moon"]');
  if (sun && moon) {
    sun.style.display = theme === 'dark' ? 'block' : 'none';
    moon.style.display = theme === 'dark' ? 'none' : 'block';
  }
}

export function initTheme() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  syncButton(button, getCurrentTheme());

  button.addEventListener('click', () => {
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    syncButton(button, next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  });
}
