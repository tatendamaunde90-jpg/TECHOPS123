// js/auth.js — Authentication & Session Management

const USERS = [
  { username: 'admin', password: 'admin123', role: 'Administrator', name: 'Admin User' },
  { username: 'user',  password: 'user123',  role: 'Standard User',  name: 'Jane Doe' },
];

function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);
  const errEl = document.getElementById('loginError');
  if (user) {
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = 'dashboard.html';
  } else {
    if (errEl) errEl.classList.remove('hidden');
    document.getElementById('username').classList.add('error');
    document.getElementById('password').classList.add('error');
  }
}

function logout() {
  sessionStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

function getCurrentUser() {
  try {
    return JSON.parse(sessionStorage.getItem('currentUser'));
  } catch { return null; }
}

function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'index.html';
    return null;
  }
  return user;
}

function populateUserUI() {
  const user = getCurrentUser();
  if (!user) return;

  // Avatar initials
  document.querySelectorAll('.js-avatar').forEach(el => {
    el.textContent = getInitials(user.name);
  });
  // Name
  document.querySelectorAll('.js-username').forEach(el => {
    el.textContent = user.name;
  });
  // Role
  document.querySelectorAll('.js-userrole').forEach(el => {
    el.textContent = user.role;
  });
}

// ── Login form handler ─────────────────────────────────────
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    login(
      document.getElementById('username').value.trim(),
      document.getElementById('password').value
    );
  });

  // Clear error on input
  ['username', 'password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      el.classList.remove('error');
      const errEl = document.getElementById('loginError');
      if (errEl) errEl.classList.add('hidden');
    });
  });
}
