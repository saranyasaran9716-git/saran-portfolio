const STORAGE_KEY = "portfolio_app_state_v1";
const THEME_KEY = "portfolio_theme_v1";

const DEFAULT_STATE = {
  profile: {
    fullName: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    headline: "MCA Final Year Student & Full-Stack Developer",
    location: "Bengaluru, India",
    availability: "Open to Work & Internships",
    bio: "I build fast, accessible, and database-driven web applications using React, Node.js, and MySQL. Passionate about clean architecture and solving real-world problems."
  },
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/" },
    { platform: "LinkedIn", url: "https://linkedin.com/" },
    { platform: "LeetCode", url: "https://leetcode.com/" }
  ],
  projects: [
    {
      id: 1,
      title: "Campus Placement & Portfolio Portal",
      category: "Full-Stack",
      summary: "Role-based placement system connecting final-year students, faculty, and recruiters.",
      description: "Built a normalized MySQL database with 9 tables, JWT authentication, student resume uploads, and recruiter filtering by CGPA and tech stack. Reduced manual placement coordination time by 60%.",
      techStack: ["React", "Node.js", "Express", "MySQL"],
      githubUrl: "https://github.com/",
      liveUrl: "#"
    },
    {
      id: 2,
      title: "AI Resume & Interview Analyzer",
      category: "AI / ML",
      summary: "Extracts skills from PDF resumes and matches candidates against job descriptions.",
      description: "Uses NLP keyword extraction and cosine similarity scoring to highlight missing skills and suggest tailored interview prep topics.",
      techStack: ["Python", "FastAPI", "NLP", "PostgreSQL"],
      githubUrl: "https://github.com/",
      liveUrl: "#"
    },
    {
      id: 3,
      title: "Real-Time Expense & Budget Tracker",
      category: "Frontend",
      summary: "Interactive personal finance dashboard with category charts and CSV export.",
      description: "Responsive SPA featuring dynamic Chart.js visualizations, recurring expense reminders, and offline-first local storage persistence.",
      techStack: ["JavaScript", "HTML5", "CSS3", "Chart.js"],
      githubUrl: "https://github.com/",
      liveUrl: "#"
    },
    {
      id: 4,
      title: "Hospital Appointment & Queue API",
      category: "Database / Backend",
      summary: "RESTful backend service with transactional slot locking and automated reminders.",
      description: "Designed ACID-compliant SQL transactions to prevent double-booking of doctor slots, complete with Swagger docs and role-based access control.",
      techStack: ["Java", "Spring Boot", "MySQL", "REST API"],
      githubUrl: "https://github.com/",
      liveUrl: "#"
    }
  ],
  skills: [
    { category: "Languages", items: ["Java", "Python", "JavaScript (ES6+)", "SQL"] },
    { category: "Frontend", items: ["React", "HTML5", "CSS3", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "Spring Boot", "REST APIs"] },
    { category: "Database & Tools", items: ["MySQL", "PostgreSQL", "Git & GitHub", "Docker"] }
  ],
  experiences: [
    {
      type: "Internship",
      title: "Full-Stack Web Developer Intern",
      org: "TechNova Solutions",
      period: "Jan 2026 – May 2026",
      desc: "Developed REST APIs in Node.js and optimized MySQL queries for an internal HR dashboard."
    },
    {
      type: "Education",
      title: "Master of Computer Applications (MCA)",
      org: "National Institute of Technology / State University",
      period: "2024 – 2026",
      desc: "CGPA: 8.9 / 10. Core coursework: DBMS, Data Structures, Web Technologies, Cloud Computing."
    },
    {
      type: "Education",
      title: "Bachelor of Computer Applications (BCA)",
      org: "City College of Computer Studies",
      period: "2021 – 2024",
      desc: "CGPA: 8.7 / 10. Led the campus coding club and organized annual hackathons."
    }
  ],
  certifications: [
    { name: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", date: "2026" },
    { name: "Database Management Systems (DBMS)", org: "NPTEL / IIT", date: "2025" },
    { name: "Smart India Hackathon Finalist", org: "Ministry of Education", date: "2025" }
  ],
  messages: [
    {
      id: 1,
      senderName: "Priya Nair (Tech Recruiter)",
      senderEmail: "priya.nair@acme.io",
      subject: "MCA Fresher — Full-Stack Role",
      body: "Hi Aarav, we liked your Campus Placement Portal project. Are you available for a technical screen this week?",
      sentAt: "Sample Message"
    }
  ]
};

let state = loadState();
let activeCategory = "All";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

/* Theme Handling */
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  document.getElementById("theme-icon").textContent = saved === "dark" ? "☀️" : "🌙";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  document.getElementById("theme-icon").textContent = next === "dark" ? "☀️" : "🌙";
});

/* Render Functions */
function renderProfile() {
  const { profile, socialLinks, projects } = state;
  document.getElementById("hero-name").textContent = profile.fullName;
  document.getElementById("footer-name").textContent = profile.fullName;
  document.getElementById("hero-headline").textContent = profile.headline;
  document.getElementById("hero-bio").textContent = profile.bio;
  document.getElementById("availability-text").textContent = profile.availability;
  document.getElementById("hero-location").textContent = profile.location;
  document.getElementById("hero-email").textContent = profile.email;
  document.getElementById("contact-email-display").textContent = profile.email;
  document.getElementById("contact-location-display").textContent = profile.location;
  document.getElementById("stat-projects").textContent = `${projects.length} Featured`;
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  const socialEl = document.getElementById("social-links");
  socialEl.innerHTML = "";
  socialLinks.forEach((s) => {
    const a = document.createElement("a");
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = `${s.platform} ↗`;
    socialEl.appendChild(a);
  });
}

function renderProjects() {
  const categories = ["All", ...new Set(state.projects.map((p) => p.category))];
  const filtersEl = document.getElementById("project-filters");
  filtersEl.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${cat === activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderProjects();
    });
    filtersEl.appendChild(btn);
  });

  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";
  const filtered = activeCategory === "All"
    ? state.projects
    : state.projects.filter((p) => p.category === activeCategory);

  filtered.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;

    const top = document.createElement("div");
    top.className = "project-card-top";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = proj.category;
    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    top.append(tag, arrow);

    const h3 = document.createElement("h3");
    h3.textContent = proj.title;

    const p = document.createElement("p");
    p.textContent = proj.summary;

    const stackDiv = document.createElement("div");
    stackDiv.className = "tag-list";
    proj.techStack.forEach((tech) => {
      const pill = document.createElement("span");
      pill.className = "tech-pill";
      pill.textContent = tech;
      stackDiv.appendChild(pill);
    });

    card.append(top, h3, p, stackDiv);
    card.addEventListener("click", () => openProjectModal(proj));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") openProjectModal(proj);
    });
    grid.appendChild(card);
  });
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = "";
  state.skills.forEach((group) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    const h3 = document.createElement("h3");
    h3.textContent = group.category;
    const items = document.createElement("div");
    items.className = "skill-items";
    group.items.forEach((skill) => {
      const pill = document.createElement("span");
      pill.className = "tech-pill";
      pill.textContent = skill;
      items.appendChild(pill);
    });
    card.append(h3, items);
    grid.appendChild(card);
  });
}

function renderExperience() {
  const timeline = document.getElementById("experience-timeline");
  timeline.innerHTML = "";
  state.experiences.forEach((exp) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    const meta = document.createElement("div");
    meta.className = "timeline-meta";
    meta.textContent = `${exp.type} • ${exp.period}`;

    const h3 = document.createElement("h3");
    h3.textContent = exp.title;

    const org = document.createElement("div");
    org.className = "timeline-org";
    org.textContent = exp.org;

    const desc = document.createElement("p");
    desc.textContent = exp.desc;

    item.append(meta, h3, org, desc);
    timeline.appendChild(item);
  });

  const certList = document.getElementById("certifications-list");
  certList.innerHTML = "";
  state.certifications.forEach((cert) => {
    const card = document.createElement("div");
    card.className = "cert-card";
    const left = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = cert.name;
    const p = document.createElement("p");
    p.textContent = cert.org;
    left.append(h4, p);

    const year = document.createElement("span");
    year.className = "tag";
    year.textContent = cert.date;

    card.append(left, year);
    certList.appendChild(card);
  });
}

/* Modals */
function openProjectModal(proj) {
  document.getElementById("modal-project-category").textContent = proj.category;
  document.getElementById("modal-project-title").textContent = proj.title;
  document.getElementById("modal-project-summary").textContent = proj.summary;
  document.getElementById("modal-project-description").textContent = proj.description || proj.summary;

  const stackEl = document.getElementById("modal-project-stack");
  stackEl.innerHTML = "";
  proj.techStack.forEach((t) => {
    const pill = document.createElement("span");
    pill.className = "tech-pill";
    pill.textContent = t;
    stackEl.appendChild(pill);
  });

  document.getElementById("modal-live-link").href = proj.liveUrl || "#";
  document.getElementById("modal-github-link").href = proj.githubUrl || "#";
  document.getElementById("project-modal").classList.add("open");
}

document.getElementById("close-project-modal").addEventListener("click", () => {
  document.getElementById("project-modal").classList.remove("open");
});

/* Hero Actions */
document.getElementById("copy-email-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(state.profile.email);
    showToast("Email copied to clipboard!");
  } catch {
    showToast(`Email: ${state.profile.email}`);
  }
});

document.getElementById("print-resume-btn").addEventListener("click", () => {
  window.print();
});

/* Contact Form */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const senderName = document.getElementById("sender-name").value.trim();
  const senderEmail = document.getElementById("sender-email").value.trim();
  const subject = document.getElementById("sender-subject").value.trim() || "Portfolio Inquiry";
  const body = document.getElementById("sender-message").value.trim();

  if (!senderName || !senderEmail || !body) {
    showToast("Please fill in all required fields.");
    return;
  }

  state.messages.unshift({
    id: Date.now(),
    senderName,
    senderEmail,
    subject,
    body,
    sentAt: new Date().toLocaleString()
  });
  saveState();
  e.target.reset();
  renderAdminLists();
  showToast("Message sent! Saved to Admin Inbox.");
});

/* Admin Panel */
const adminModal = document.getElementById("admin-modal");

document.getElementById("open-admin-btn").addEventListener("click", () => {
  populateAdminProfile();
  renderAdminLists();
  adminModal.classList.add("open");
});

document.getElementById("close-admin-modal").addEventListener("click", () => {
  adminModal.classList.remove("open");
});

document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".admin-tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.adminTab}`).classList.add("active");
  });
});

function populateAdminProfile() {
  document.getElementById("edit-name").value = state.profile.fullName;
  document.getElementById("edit-email").value = state.profile.email;
  document.getElementById("edit-headline").value = state.profile.headline;
  document.getElementById("edit-location").value = state.profile.location;
  document.getElementById("edit-availability").value = state.profile.availability;
  document.getElementById("edit-bio").value = state.profile.bio;
}

document.getElementById("admin-profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.profile.fullName = document.getElementById("edit-name").value.trim();
  state.profile.email = document.getElementById("edit-email").value.trim();
  state.profile.headline = document.getElementById("edit-headline").value.trim();
  state.profile.location = document.getElementById("edit-location").value.trim();
  state.profile.availability = document.getElementById("edit-availability").value;
  state.profile.bio = document.getElementById("edit-bio").value.trim();
  saveState();
  renderProfile();
  showToast("Profile updated!");
});

document.getElementById("admin-project-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("new-proj-title").value.trim();
  const category = document.getElementById("new-proj-category").value;
  const summary = document.getElementById("new-proj-summary").value.trim();
  const description = document.getElementById("new-proj-desc").value.trim();
  const stackRaw = document.getElementById("new-proj-stack").value;
  const githubUrl = document.getElementById("new-proj-github").value.trim() || "#";

  const techStack = stackRaw.split(",").map((s) => s.trim()).filter(Boolean);
  state.projects.unshift({
    id: Date.now(),
    title,
    category,
    summary,
    description: description || summary,
    techStack,
    githubUrl,
    liveUrl: "#"
  });
  saveState();
  e.target.reset();
  renderProjects();
  renderProfile();
  renderAdminLists();
  showToast("Project added!");
});

function renderAdminLists() {
  document.getElementById("unread-count").textContent = state.messages.length;

  const projList = document.getElementById("admin-projects-list");
  projList.innerHTML = "";
  state.projects.forEach((p) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    const info = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = p.title;
    const small = document.createElement("div");
    small.className = "section-sub";
    small.textContent = p.category;
    info.append(strong, small);

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-sm btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      state.projects = state.projects.filter((item) => item.id !== p.id);
      saveState();
      renderProjects();
      renderProfile();
      renderAdminLists();
      showToast("Project deleted.");
    });

    row.append(info, delBtn);
    projList.appendChild(row);
  });

  const msgList = document.getElementById("admin-messages-list");
  msgList.innerHTML = "";
  if (state.messages.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-sub";
    empty.textContent = "No messages yet.";
    msgList.appendChild(empty);
    return;
  }

  state.messages.forEach((m) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    const info = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = `${m.senderName} (${m.senderEmail})`;
    const subj = document.createElement("div");
    subj.className = "section-sub";
    subj.textContent = `${m.subject} • ${m.sentAt}`;
    const body = document.createElement("p");
    body.textContent = m.body;
    info.append(strong, subj, body);

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-sm btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      state.messages = state.messages.filter((item) => item.id !== m.id);
      saveState();
      renderAdminLists();
    });

    row.append(info, delBtn);
    msgList.appendChild(row);
  });
}

document.getElementById("reset-demo-btn").addEventListener("click", () => {
  state = structuredClone(DEFAULT_STATE);
  saveState();
  renderAll();
  populateAdminProfile();
  renderAdminLists();
  showToast("Demo data restored.");
});

/* Close modals on backdrop click */
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
});

function renderAll() {
  renderProfile();
  renderProjects();
  renderSkills();
  renderExperience();
  renderAdminLists();
}

initTheme();
renderAll();
