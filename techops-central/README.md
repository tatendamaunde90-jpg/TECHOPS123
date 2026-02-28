# TechOps Central

> Operations Management Platform for ICT companies — built with HTML, CSS, Vanilla JS + Docker (Nginx)

---

## Quick Start

```bash
docker compose up --build
```

Then open **http://localhost:8080** in your browser.

---

## Test Credentials

| Username | Password  | Role            |
|----------|-----------|-----------------|
| `admin`  | `admin123`| Administrator   |
| `user`   | `user123` | Standard User   |

---

## Modules Implemented

| Module | Description |
|--------|-------------|
| **Dashboard** | Live metrics summary across all modules |
| **Project Tracker** | Sortable/filterable table — full CRUD, overdue flagging |
| **Sales Pipeline** | Kanban board with drag-and-drop, stage tracking |
| **Task Manager** | Kanban board — priorities, overdue indicators, linked projects |

---

## Tech Stack

- **Frontend:** HTML5, CSS3 (CSS Variables, Grid, Flexbox), Vanilla JavaScript (ES6+)
- **Web Server:** Nginx (Alpine)
- **Containerisation:** Docker + Docker Compose
- **No backend required** — all state managed in-memory via JavaScript

---

## Project Structure

```
techops-central/
├── index.html          ← Login page
├── dashboard.html      ← Operations dashboard
├── projects.html       ← Module 1: Project Tracker
├── pipeline.html       ← Module 2: Sales Pipeline
├── tasks.html          ← Module 5: Task Manager
├── css/
│   ├── main.css        ← Design system, layout, components
│   └── auth.css        ← Login page styles
├── js/
│   ├── data.js         ← Central data store + CRUD helpers
│   ├── auth.js         ← Login/logout/session management
│   └── sidebar.js      ← Sidebar component renderer
├── Dockerfile
├── docker-compose.yml
└── nginx.conf
```

---

## Sample Data Included

- **9 projects** across all statuses (Zimbabwe/regional clients)
- **11 pipeline opportunities** across all 5 Kanban stages
- **14 tasks** across To Do, In Progress, and Done columns

---

## Stopping the Platform

```bash
docker compose down
```
