# Student & Job-Ready Portfolio Application

A modern, responsive portfolio web application built for **BCA / MCA Final Year Projects** and **job/internship seekers**. It runs directly in the browser with zero build tools required, and includes a full **MySQL 3NF database schema** for backend integration.

## Features
- **Recruiter-First Hero:** Name, headline, availability badge, 1-click Copy Email, Resume print/export, and social links.
- **Projects Showcase:** Category filter tabs (`All`, `Full-Stack`, `Frontend`, `AI / ML`, `Database / Backend`) and interactive Project Detail modal.
- **Skills & Experience:** Categorized tech stack + Education, Internship, and Certification timeline.
- **Interactive Contact Form:** Client-side validation and local message inbox.
- **Built-in Admin / Update Mode:** Update your profile, add/delete projects, and read recruiter messages directly in the UI (persisted via `localStorage`).
- **Dark / Light Mode:** Persisted theme preference.

## Project Structure
```text
portfolio-app/
├── index.html                  # Main application markup & modals
├── styles.css                  # Responsive styles, Dark/Light themes, print resume CSS
├── app.js                      # State management, filtering, modals, admin CRUD
├── database/
│   └── portfolio_db.sql        # MySQL 3NF schema (9 normalized tables)
└── README.md                   # Documentation
```

## Quick Start
1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox).
2. Click **"Admin Mode"** in the top navigation bar to customize your name, headline, bio, projects, or view contact messages.
3. To connect a MySQL backend later, import `database/portfolio_db.sql` into MySQL Workbench or phpMyAdmin.
