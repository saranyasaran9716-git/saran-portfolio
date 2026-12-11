const SKILLS = [
  { name: "HTML", level: 92 },
  { name: "CSS", level: 88 },
  { name: "SQL", level: 86 },
  { name: "Artificial Intelligence", level: 82 },
  { name: "IoT (Internet of Things)", level: 80 }
];

const PROJECTS = [
  {
    id: 1,
    icon: "🤖",
    tag: "Artificial Intelligence",
    title: "AI Student Attendance & Emotion Analyzer",
    shortDesc: "Automated attendance system using computer vision and SQL logging.",
    fullDesc: "Built an AI-powered classroom attendance tracker that detects student faces in real time, records timestamps into a normalized SQL database, and exports daily attendance reports.",
    tech: ["Artificial Intelligence", "SQL", "HTML", "CSS"],
    link: "https://github.com"
  },
  {
    id: 2,
    icon: "📡",
    tag: "IoT Systems",
    title: "Smart Campus Energy & Environment Monitor",
    shortDesc: "IoT sensor network monitoring classroom temperature, humidity, and power usage.",
    fullDesc: "Designed an IoT prototype using temperature and motion sensors to automate classroom lighting and fan control. Streams sensor telemetry to a web dashboard and logs historical usage in SQL.",
    tech: ["IoT", "HTML", "CSS", "SQL"],
    link: "https://github.com"
  },
  {
    id: 3,
    icon: "🗄️",
    tag: "SQL & Web",
    title: "Library & Academic Resource Manager",
    shortDesc: "Web-based library system with normalized SQL backend for book tracking and fines.",
    fullDesc: "Developed a Library Management System with responsive HTML/CSS pages and normalized SQL tables for student registration, book issue/return, and automated overdue calculations.",
    tech: ["SQL", "HTML", "CSS"],
    link: "https://github.com"
  },
  {
    id: 4,
    icon: "🌐",
    tag: "Web & AI",
    title: "Smart Career & Skill Recommender",
    shortDesc: "Web portal matching student skills to entry-level tech roles and learning paths.",
    fullDesc: "Created a responsive web interface in HTML, CSS, and JavaScript that evaluates a student's skill profile with AI-driven rules and recommends targeted projects and certifications.",
    tech: ["HTML", "CSS", "Artificial Intelligence"],
    link: "https://github.com"
  }
];

/* Render Skills */
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = "";
  SKILLS.forEach((skill) => {
    const card = document.createElement("div");
    card.className = "glass-card skill-card";

    const top = document.createElement("div");
    top.className = "skill-top";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = skill.name;
    const pctSpan = document.createElement("span");
    pctSpan.className = "skill-pct";
    pctSpan.textContent = `${skill.level}%`;
    top.append(nameSpan, pctSpan);

    const track = document.createElement("div");
    track.className = "progress-track";
    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.dataset.level = skill.level;
    track.appendChild(fill);

    card.append(top, track);
    grid.appendChild(card);
  });
}

/* Render Projects */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";
  PROJECTS.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "glass-card project-card";

    const banner = document.createElement("div");
    banner.className = "project-banner";
    banner.textContent = proj.icon;

    const body = document.createElement("div");
    body.className = "project-body";

    const tag = document.createElement("span");
    tag.className = "section-tag";
    tag.textContent = proj.tag;

    const h3 = document.createElement("h3");
    h3.textContent = proj.title;

    const p = document.createElement("p");
    p.textContent = proj.shortDesc;

    const techRow = document.createElement("div");
    techRow.className = "tech-row";
    proj.tech.forEach((t) => {
      const pill = document.createElement("span");
      pill.className = "tech-pill";
      pill.textContent = t;
      techRow.appendChild(pill);
    });

    const btn = document.createElement("button");
    btn.className = "btn btn-outline";
    btn.textContent = "View Project →";
    btn.addEventListener("click", () => openProjectModal(proj));

    body.append(tag, h3, p, techRow, btn);
    card.append(banner, body);
    grid.appendChild(card);
  });
}

/* Modal */
function openProjectModal(proj) {
  document.getElementById("modal-tag").textContent = proj.tag;
  document.getElementById("modal-title").textContent = proj.title;
  document.getElementById("modal-desc").textContent = proj.fullDesc;
  document.getElementById("modal-link").href = proj.link;

  const techEl = document.getElementById("modal-tech");
  techEl.innerHTML = "";
  proj.tech.forEach((t) => {
    const pill = document.createElement("span");
    pill.className = "tech-pill";
    pill.textContent = t;
    techEl.appendChild(pill);
  });

  document.getElementById("project-modal").classList.add("open");
}

document.getElementById("modal-close").addEventListener("click", () => {
  document.getElementById("project-modal").classList.remove("open");
});

document.getElementById("project-modal").addEventListener("click", (e) => {
  if (e.target.id === "project-modal") {
    e.currentTarget.classList.remove("open");
  }
});

/* Mobile Menu */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

/* Scroll Reveal & Skill Bar Animation */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".progress-fill").forEach((bar) => {
          bar.style.width = `${bar.dataset.level}%`;
        });
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* Active Nav Highlight on Scroll */
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + 120;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      link.classList.toggle("active", scrollY >= top && scrollY < top + height);
    }
  });
});

/* Toast */
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

/* Download Resume */
document.getElementById("download-resume-btn").addEventListener("click", () => {
  showToast("Opening print dialog — choose 'Save as PDF' for your resume!");
  setTimeout(() => window.print(), 400);
});

/* Contact Form */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();

  if (!name || !email || !msg) {
    showToast("Please fill in your name, email, and message.");
    return;
  }

  e.target.reset();
  showToast(`Thank you, ${name}! Your message has been received.`);
});

/* Profile Photo Import */
const PHOTO_KEY = "saranya_profile_photo_v1";
const photoInput = document.getElementById("photo-upload");
const profileImg = document.getElementById("profile-img");
const profileSvg = document.getElementById("profile-svg");

function applyProfilePhoto(dataUrl) {
  if (!dataUrl) return;
  profileImg.src = dataUrl;
  profileImg.classList.remove("hidden");
  profileSvg.classList.add("hidden");
}

const savedPhoto = localStorage.getItem(PHOTO_KEY);
if (savedPhoto) applyProfilePhoto(savedPhoto);

photoInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result);
    applyProfilePhoto(dataUrl);
    try {
      localStorage.setItem(PHOTO_KEY, dataUrl);
    } catch {
      // Ignore storage quota errors for very large images
    }
    showToast("Profile photo imported!");
  };
  reader.readAsDataURL(file);
});

/* Background Theme Switcher */
const BG_KEY = "saranya_bg_theme_v1";
const bgSelect = document.getElementById("bg-theme-select");

function applyBgTheme(theme) {
  if (theme === "cosmic") {
    document.documentElement.removeAttribute("data-bg");
  } else {
    document.documentElement.setAttribute("data-bg", theme);
  }
  bgSelect.value = theme;
}

const savedBg = localStorage.getItem(BG_KEY) || "cosmic";
applyBgTheme(savedBg);

bgSelect.addEventListener("change", (e) => {
  const theme = e.target.value;
  applyBgTheme(theme);
  localStorage.setItem(BG_KEY, theme);
  showToast("Background theme updated!");
});

renderSkills();
renderProjects();
