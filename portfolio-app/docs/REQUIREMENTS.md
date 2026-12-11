# Portfolio Application — Software Requirements Specification (SRS)

## 1. Introduction
### 1.1 Purpose
To develop a responsive, database-driven **Portfolio Web Application** for BCA/MCA students and job seekers to showcase their profile, technical skills, academic/personal projects, certifications, and resume to recruiters and hiring managers.

### 1.2 Scope
The application consists of:
- **Public Portfolio View:** Accessible to recruiters and visitors to browse projects, skills, experience, and send contact inquiries.
- **Admin / Student Update Panel:** Allows the portfolio owner to update profile details, manage projects, and view contact messages.
- **Database Layer (`portfolio_db.sql`):** A normalized (3NF) MySQL schema with 9 tables supporting full-stack expansion.

---

## 2. User Roles
1. **Visitor / Recruiter:** Views portfolio sections, filters projects, inspects project details, prints/downloads resume, and submits contact messages.
2. **Admin / Portfolio Owner:** Updates personal info, availability status, adds/deletes projects, and reads/manages inbox messages.

---

## 3. Functional Requirements
| ID | Module | Requirement Description |
| :--- | :--- | :--- |
| **FR-1** | **Profile & Hero** | Display full name, headline, bio, location, email, availability status badge, social links, and quick CTAs (`View Projects`, `Resume / Print`, `Copy Email`). |
| **FR-2** | **Projects Showcase** | Display project cards with category filter tabs (`All`, `Full-Stack`, `Frontend`, `AI / ML`, `Database / Backend`) and a detail modal showing problem, solution, tech stack, GitHub, and Live Demo links. |
| **FR-3** | **Skills** | Display technical skills grouped by category (`Languages`, `Frontend`, `Backend`, `Database & Tools`). |
| **FR-4** | **Experience & Certs** | Display chronological timeline for Education, Internships, and Work Experience, plus a Certifications & Awards list. |
| **FR-5** | **Contact Form** | Validate Name, Email, Subject, and Message fields and save inquiries to the Admin Inbox / database. |
| **FR-6** | **Admin / Update Panel** | Provide an authenticated/dedicated panel to edit profile fields, add/delete projects, and read/delete contact messages. |

---

## 4. Non-Functional Requirements
| Category | Requirement |
| :--- | :--- |
| **Usability & UI** | Clean, modern interface with Dark/Light mode toggle persisted in browser storage. |
| **Responsiveness** | Fully responsive across desktop (1024px+), tablet (768px+), and mobile (320px+) screens. |
| **Performance** | Fast initial render (< 2 seconds) with zero heavy external dependencies. |
| **Print / Export** | Clean `@media print` stylesheet so the portfolio exports neatly as a PDF resume. |
| **Data Integrity** | Normalized 3NF MySQL database schema with Primary Keys, Foreign Keys, and `ON DELETE CASCADE` constraints. |
| **Security** | Client/server input validation, XSS-safe DOM rendering, and password hashing (`password_hash`) when connected to a backend. |

---

## 5. Hardware & Software Requirements
### 5.1 Software Requirements (Frontend / Current Build)
- **Languages:** HTML5, CSS3, JavaScript (ES6+)
- **Browser:** Any modern web browser (Chrome, Edge, Firefox, Safari)
- **Database (Optional Backend):** MySQL 8+ / MariaDB (XAMPP, phpMyAdmin, or MySQL Workbench)

### 5.2 Hardware Requirements (Minimum)
- **Processor:** Dual-Core 1.8 GHz or higher
- **RAM:** 4 GB minimum
- **Storage:** 100 MB free disk space
