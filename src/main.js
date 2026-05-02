
import { state } from './state.js';
import { renderSidebar } from './components/sidebar.js';
import { renderLanding } from './pages/landing.js';
import { renderAuth } from './pages/auth.js';
import { renderApp } from './pages/app.js';
import { renderModal } from './components/modal.js';

// --- CORE LOGIC ---

const applyTheme = (theme) => {
  const html = document.documentElement;
  state.theme = theme;
  if (theme === 'light') {
    html.classList.add('light-mode');
  } else {
    html.classList.remove('light-mode');
  }
  localStorage.setItem('verses-theme', theme);
  render();
};

const toggleTheme = () => {
  const newTheme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
};

// Initialize theme
const initTheme = () => {
  const savedTheme = localStorage.getItem('verses-theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }
};

const navigate = (page) => {
  state.currentPage = page;
  state.selectedVerseId = null;
  state.isCreating = false;
  state.isViewingProfile = false;
  render();
  window.scrollTo(0, 0);
};

const render = () => {
  renderSidebar(state);
  const container = document.getElementById('main-container');
  if (!container) return;
  container.innerHTML = '';

  switch (state.currentPage) {
    case 'landing':
      renderLanding(container);
      break;
    case 'login':
      renderAuth(container, 'login');
      break;
    case 'signup':
      renderAuth(container, 'signup');
      break;
    case 'app':
    case 'trending':
      renderApp(container, state);
      break;
  }

  renderModal(state);
  if (typeof lucide !== 'undefined') lucide.createIcons();
};

// --- GLOBAL EXPOSURE (for inline onclick handlers) ---
window.state = state;
window.navigate = navigate;
window.toggleTheme = toggleTheme;

window.setRole = (role) => {
  state.user.role = role;
  render();
};

window.setFilter = (filter) => {
  state.activeFilter = filter;
  render();
};

window.handleSearch = (query) => {
  state.searchQuery = query.toLowerCase();
  render();
  // Keep focus and cursor position in search input after render
  const input = document.getElementById('search-input');
  if (input) {
    input.focus();
    input.setSelectionRange(state.searchQuery.length, state.searchQuery.length);
  }
};

window.openCreator = () => {
  state.isCreating = true;
  render();
};

window.openProfile = () => {
  state.isViewingProfile = true;
  render();
};

window.openDetail = (id) => {
  state.selectedVerseId = id;
  render();
};

window.closeModal = () => {
  state.isCreating = false;
  state.isViewingProfile = false;
  state.selectedVerseId = null;
  render();
};

window.vote = (verseId, optionId) => {
  const verse = state.verses.find(v => v.id === verseId);
  if (!verse) return;
  const option = verse.options.find(o => o.id === optionId);
  if (option) {
    option.votes++;
    render();
  }
};

window.addComment = () => {
  const input = document.getElementById('comment-input');
  if (!input || !input.value.trim() || !state.selectedVerseId) return;
  
  const verse = state.verses.find(v => v.id === state.selectedVerseId);
  if (verse) {
    verse.comments.push({
      id: 'c' + Date.now(),
      userName: state.user.name,
      text: input.value.trim(),
      likes: 0
    });
    input.value = '';
    render();
  }
};

window.handleAuthSubmit = (e, mode) => {
  e.preventDefault();
  state.isAuthenticated = true;
  state.currentPage = 'app';
  if (mode === 'signup') {
    state.user.name = document.getElementById('auth-name').value;
  }
  render();
};

window.createVerse = (e) => {
  e.preventDefault();
  const type = document.getElementById('v-type').value;
  const title = document.getElementById('v-title').value;
  const desc = document.getElementById('v-desc').value;
  const opts = document.getElementById('v-opts').value.split(',').map(o => ({
    id: 'o' + Math.random().toString(36).substr(2, 5),
    text: o.trim(),
    votes: 0
  }));

  state.verses.unshift({
    id: 'v' + Date.now(),
    title,
    type,
    creatorName: state.user.name,
    description: desc,
    options: opts,
    likes: 0,
    createdAt: Date.now(),
    comments: [],
    isTakenDown: false
  });

  state.isCreating = false;
  render();
};

window.handleTakeDown = (id) => {
  const verse = state.verses.find(v => v.id === id);
  if (verse) {
    verse.isTakenDown = true;
    render();
  }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  render();
});
