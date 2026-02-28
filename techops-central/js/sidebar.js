// js/sidebar.js — Injects sidebar HTML and wires up nav active state

function renderSidebar(activePage) {
  const user = getCurrentUser();
  if (!user) return;

  const navItems = [
    { href: 'dashboard.html', icon: '📊', label: 'Dashboard',      page: 'dashboard' },
    { href: 'projects.html',  icon: '📁', label: 'Projects',       page: 'projects'  },
    { href: 'pipeline.html',  icon: '💼', label: 'Sales Pipeline', page: 'pipeline'  },
    { href: 'tasks.html',     icon: '✅', label: 'Task Manager',   page: 'tasks'     },
  ];

  const navHTML = navItems.map(item => `
    <a href="${item.href}" class="nav-link ${activePage === item.page ? 'active' : ''}">
      <span class="nav-icon">${item.icon}</span>
      ${item.label}
    </a>
  `).join('');

  const sidebarHTML = `
    <div class="sidebar-brand">
      <div class="brand-icon">⚙</div>
      <div>
        <span class="brand-name">TechOps Central</span>
        <span class="brand-sub">Operations Management</span>
      </div>
    </div>

    <div class="sidebar-section-label">Navigation</div>
    <nav class="sidebar-nav">${navHTML}</nav>

    <div class="sidebar-footer">
      <div class="user-info">
        <div class="user-avatar js-avatar">${getInitials(user.name)}</div>
        <div>
          <div class="user-name js-username">${user.name}</div>
          <div class="user-role js-userrole">${user.role}</div>
        </div>
      </div>
      <button class="btn-logout" onclick="logout()">
        <span>⎋</span> Sign Out
      </button>
    </div>
  `;

  const sidebarEl = document.getElementById('sidebar');
  if (sidebarEl) sidebarEl.innerHTML = sidebarHTML;
}
