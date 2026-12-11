-- BCA / MCA Final Year Project: Portfolio Application Database
-- Compatible with MySQL 8+ / MariaDB (XAMPP, phpMyAdmin, MySQL Workbench)

CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- 1. Users Table
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    headline VARCHAR(150) NOT NULL,
    bio TEXT,
    phone VARCHAR(20),
    location VARCHAR(100),
    profile_image_url VARCHAR(255),
    resume_url VARCHAR(255),
    availability_status ENUM('Open to Work', 'Internship', 'Freelance', 'Not Available') DEFAULT 'Open to Work',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Project Categories Table
CREATE TABLE project_categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL UNIQUE
);

-- 3. Projects Table
CREATE TABLE projects (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    category_id INT,
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(160) NOT NULL UNIQUE,
    short_summary VARCHAR(255) NOT NULL,
    detailed_description TEXT,
    tech_stack VARCHAR(255) NOT NULL,
    github_url VARCHAR(255),
    live_demo_url VARCHAR(255),
    is_featured BOOLEAN DEFAULT FALSE,
    completed_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES project_categories(category_id) ON DELETE SET NULL
);

-- 4. Project Images Table
CREATE TABLE project_images (
    image_id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    caption VARCHAR(150),
    sort_order INT DEFAULT 1,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);

-- 5. Skills Table
CREATE TABLE skills (
    skill_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    skill_name VARCHAR(80) NOT NULL,
    category ENUM('Language', 'Frontend', 'Backend', 'Database', 'Tools') NOT NULL,
    proficiency_level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Intermediate',
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 6. Experiences (Education & Work/Internships) Table
CREATE TABLE experiences (
    exp_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    exp_type ENUM('Education', 'Internship', 'Full-Time') NOT NULL,
    title_or_degree VARCHAR(150) NOT NULL,
    organization VARCHAR(150) NOT NULL,
    location VARCHAR(100),
    start_date DATE NOT NULL,
    end_date DATE,
    is_current BOOLEAN DEFAULT FALSE,
    description TEXT,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 7. Certifications Table
CREATE TABLE certifications (
    cert_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    cert_name VARCHAR(150) NOT NULL,
    issuing_org VARCHAR(120) NOT NULL,
    issue_date DATE,
    credential_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 8. Social Links Table
CREATE TABLE social_links (
    link_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    platform_name VARCHAR(50) NOT NULL,
    profile_url VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 9. Contact Messages Table
CREATE TABLE messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    sender_name VARCHAR(100) NOT NULL,
    sender_email VARCHAR(150) NOT NULL,
    subject VARCHAR(150),
    message_body TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Seed Default Project Categories
INSERT INTO project_categories (category_name) VALUES
('Full-Stack'),
('Frontend'),
('AI / ML'),
('Database / Backend'),
('Mobile App');
