// Theme toggle with smooth gradient morph
const root = document.documentElement;
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function getStoredTheme() {
  return localStorage.getItem('theme-preference');
}

function setStoredTheme(theme) {
  localStorage.setItem('theme-preference', theme);
}

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  metaTheme.setAttribute('content', theme === 'dark' ? '#0b0b0f' : '#f6f7f9');
}

function toggleTheme() {
  const current = html.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  // gradient morph via body overlay opacity and quick transition
  document.body.style.transition = 'background 400ms var(--ease-smooth), color 400ms var(--ease-smooth)';
  applyTheme(next);
  setStoredTheme(next);
}

(function initTheme() {
  const pref = getStoredTheme();
  if (pref) applyTheme(pref);
  themeToggle?.addEventListener('click', toggleTheme);
})();

// footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
