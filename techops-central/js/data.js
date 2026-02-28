// ============================================================
// js/data.js — TechOps Central: Central State & Data Store
// All application state lives here. No backend required.
// ============================================================

const AppData = {

  // ── PROJECTS ─────────────────────────────────────────────
  projects: [
    { id:1,  name:'ZimTel Network Infrastructure Upgrade', client:'ZimTel Communications',    status:'In Progress',  startDate:'2025-01-15', deadline:'2025-07-31', budget:85000,  lead:'Alice Moyo',        progress:62 },
    { id:2,  name:'Harare CBD CCTV Surveillance System',   client:'City of Harare',           status:'Completed',    startDate:'2024-10-01', deadline:'2025-02-28', budget:32000,  lead:'Brian Chikwanda',   progress:100 },
    { id:3,  name:'ERP Implementation — RetailCo ZW',      client:'RetailCo Zimbabwe',        status:'Not Started',  startDate:'2025-04-01', deadline:'2025-09-30', budget:120000, lead:'Alice Moyo',        progress:0 },
    { id:4,  name:'Cybersecurity Audit — FBC Bank',        client:'FBC Bank Zimbabwe',        status:'In Progress',  startDate:'2025-02-10', deadline:'2025-04-15', budget:24000,  lead:'Tendai Rusike',     progress:78 },
    { id:5,  name:'IoT Smart Metering — ZESA',             client:'ZESA Holdings',            status:'On Hold',      startDate:'2025-01-20', deadline:'2025-06-01', budget:210000, lead:'Brian Chikwanda',   progress:34 },
    { id:6,  name:'VoIP Migration — Econet Offices',       client:'Econet Wireless',          status:'In Progress',  startDate:'2025-03-01', deadline:'2025-05-31', budget:18500,  lead:'Tendai Rusike',     progress:45 },
    { id:7,  name:'Cloud Migration — OK Zimbabwe',         client:'OK Zimbabwe Ltd',          status:'Completed',    startDate:'2024-11-15', deadline:'2025-01-31', budget:67000,  lead:'Alice Moyo',        progress:100 },
    { id:8,  name:'Digital Classroom Rollout — MoPSE',    client:'Ministry of Education ZW', status:'In Progress',  startDate:'2025-02-01', deadline:'2025-03-15', budget:155000, lead:'Brian Chikwanda',   progress:88 },
    { id:9,  name:'Fibre Backbone — Bulawayo Corridor',    client:'TelOne Zimbabwe',          status:'Not Started',  startDate:'2025-05-01', deadline:'2025-12-31', budget:340000, lead:'Tendai Rusike',     progress:0 },
  ],

  // ── SALES PIPELINE ───────────────────────────────────────
  pipeline: [
    { id:1,  client:'Zimnat Insurance',          solution:'Cybersecurity Assessment & SOC Setup',         value:48000,  stage:'Lead',        nextAction:'Schedule discovery call',      closeDate:'2025-06-30', salesperson:'Alice Moyo' },
    { id:2,  client:'NMB Bank',                  solution:'Network Refresh & SD-WAN Deployment',          value:120000, stage:'Proposal',    nextAction:'Submit proposal document',     closeDate:'2025-05-15', salesperson:'Brian Chikwanda' },
    { id:3,  client:'Grain Marketing Board',     solution:'IoT Grain Silo Monitoring System',             value:75000,  stage:'Negotiation', nextAction:'Counter-propose on pricing',  closeDate:'2025-04-30', salesperson:'Tendai Rusike' },
    { id:4,  client:'CBZ Holdings',              solution:'Enterprise Wi-Fi Upgrade — All Branches',      value:95000,  stage:'Won',         nextAction:'Issue purchase order',         closeDate:'2025-03-31', salesperson:'Alice Moyo' },
    { id:5,  client:'Sable Chemical Industries', solution:'SCADA & Industrial Automation',                value:280000, stage:'Lost',        nextAction:'Send closure debrief',         closeDate:'2025-02-28', salesperson:'Brian Chikwanda' },
    { id:6,  client:'Rainbow Tourism Group',     solution:'Hotel Property Management System + Wi-Fi',     value:42000,  stage:'Lead',        nextAction:'Send capability deck',         closeDate:'2025-07-15', salesperson:'Tendai Rusike' },
    { id:7,  client:'POSB Zimbabwe',             solution:'Core Banking IT Infrastructure Refresh',        value:190000, stage:'Proposal',    nextAction:'Present to IT Committee',      closeDate:'2025-06-01', salesperson:'Alice Moyo' },
    { id:8,  client:'NetOne Cellular',           solution:'Data Centre Cooling & Power Solutions',         value:65000,  stage:'Negotiation', nextAction:'Finalise SLA terms',           closeDate:'2025-05-01', salesperson:'Brian Chikwanda' },
    { id:9,  client:'Harare Poly University',    solution:'Campus LAN Upgrade + E-Learning Platform',     value:38000,  stage:'Won',         nextAction:'Sign contract & mobilise',     closeDate:'2025-03-15', salesperson:'Tendai Rusike' },
    { id:10, client:'Dairibord Zimbabwe',        solution:'Cold Chain IoT Monitoring & ERP Integration',  value:112000, stage:'Proposal',    nextAction:'Technical demo next week',     closeDate:'2025-07-01', salesperson:'Alice Moyo' },
    { id:11, client:'Air Zimbabwe',              solution:'Airport Ops Digital Transformation',            value:225000, stage:'Lead',        nextAction:'Initial meeting confirmed',    closeDate:'2025-09-30', salesperson:'Brian Chikwanda' },
  ],

  // ── TASKS ────────────────────────────────────────────────
  tasks: [
    { id:1,  title:'Finalise ZimTel network topology diagram',           description:'Complete Layer 2/3 design docs',   assignee:'Alice Moyo',      priority:'High',   dueDate:'2025-04-05', column:'To Do',      projectId:1 },
    { id:2,  title:'Conduct FBC cybersecurity gap analysis',             description:'Use NIST framework baseline',       assignee:'Tendai Rusike',   priority:'Urgent', dueDate:'2025-04-02', column:'In Progress', projectId:4 },
    { id:3,  title:'Draft NMB Bank SD-WAN proposal',                    description:'Include 3-year TCO breakdown',      assignee:'Brian Chikwanda', priority:'High',   dueDate:'2025-04-10', column:'In Progress', projectId:null },
    { id:4,  title:'Order IoT sensor hardware for ZESA pilot',           description:'Min 200 units for phase 1',         assignee:'Brian Chikwanda', priority:'Medium', dueDate:'2025-04-20', column:'To Do',      projectId:5 },
    { id:5,  title:'Deliver MoPSE classroom devices — Batch 3',          description:'60 laptops, Bindura district',      assignee:'Alice Moyo',      priority:'Urgent', dueDate:'2025-04-01', column:'In Progress', projectId:8 },
    { id:6,  title:'Update project tracker with FBC audit progress',     description:'',                                  assignee:'Tendai Rusike',   priority:'Low',    dueDate:'2025-04-08', column:'To Do',      projectId:4 },
    { id:7,  title:'Econet VoIP — user acceptance testing',              description:'UAT with Econet IT team on-site',   assignee:'Tendai Rusike',   priority:'Medium', dueDate:'2025-04-15', column:'In Progress', projectId:6 },
    { id:8,  title:'Prepare Grain Marketing Board counter-proposal',     description:'Revise margin to 18%',              assignee:'Alice Moyo',      priority:'High',   dueDate:'2025-04-03', column:'To Do',      projectId:null },
    { id:9,  title:'Close out OK Zimbabwe cloud migration',              description:'Final acceptance sign-off docs',    assignee:'Alice Moyo',      priority:'Medium', dueDate:'2025-03-28', column:'Done',       projectId:7 },
    { id:10, title:'Procure Cisco switches for ZimTel site A',           description:'ASR 9000 series, 4 units',          assignee:'Brian Chikwanda', priority:'High',   dueDate:'2025-03-25', column:'Done',       projectId:1 },
    { id:11, title:'Send CBZ Holdings purchase order acknowledgement',   description:'',                                  assignee:'Alice Moyo',      priority:'Medium', dueDate:'2025-03-20', column:'Done',       projectId:null },
    { id:12, title:'Follow up Zimnat Insurance discovery call',          description:'Check calendar for week of 7 Apr',  assignee:'Alice Moyo',      priority:'Low',    dueDate:'2025-04-14', column:'To Do',      projectId:null },
    { id:13, title:'Document MoPSE e-classroom SOP manual',             description:'Must be submitted with final batch', assignee:'Brian Chikwanda', priority:'Medium', dueDate:'2025-04-12', column:'To Do',      projectId:8 },
    { id:14, title:'POSB proposal — IT committee presentation prep',     description:'Slides + live demo environment',    assignee:'Alice Moyo',      priority:'High',   dueDate:'2025-04-28', column:'To Do',      projectId:null },
  ],

  // ── ID COUNTERS ──────────────────────────────────────────
  nextId: { projects: 10, pipeline: 12, tasks: 15 },
};

// ── CRUD HELPERS ──────────────────────────────────────────

function addRecord(entity, data) {
  const record = { ...data, id: AppData.nextId[entity]++ };
  AppData[entity].push(record);
  return record;
}

function updateRecord(entity, id, updates) {
  const idx = AppData[entity].findIndex(r => r.id === id);
  if (idx !== -1) {
    AppData[entity][idx] = { ...AppData[entity][idx], ...updates };
    return AppData[entity][idx];
  }
  return null;
}

function deleteRecord(entity, id) {
  AppData[entity] = AppData[entity].filter(r => r.id !== id);
}

function getRecord(entity, id) {
  return AppData[entity].find(r => r.id === id) || null;
}

// ── UTILITIES ─────────────────────────────────────────────

function today() {
  return new Date().toISOString().split('T')[0];
}

function isOverdue(dateStr, ...excludeStatuses) {
  return dateStr < today();
}

function formatCurrency(amount) {
  return '$' + Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getInitials(name) {
  return (name || '?').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

// ── TOAST UTILITY ─────────────────────────────────────────

function showToast(message, type = 'success') {
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || '✓'}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ── FORM VALIDATION ───────────────────────────────────────

function validateField(inputId, message, isInvalid) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(inputId + 'Err');
  if (!input) return true;
  if (isInvalid) {
    input.classList.add('error');
    if (errEl) { errEl.textContent = message; errEl.classList.add('show'); }
    return false;
  } else {
    input.classList.remove('error');
    if (errEl) errEl.classList.remove('show');
    return true;
  }
}

function clearErrors(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll('.form-input, .form-select').forEach(el => el.classList.remove('error'));
  form.querySelectorAll('.field-error').forEach(el => el.classList.remove('show'));
}
