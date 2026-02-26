-- ============================================
-- Portfolio Database Schema (MySQL)
-- ============================================

-- Create database (run manually if needed)
-- CREATE DATABASE IF NOT EXISTS portfolio_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE portfolio_db;

-- ============================================
-- 1. MESSAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS messages (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(100)  NOT NULL,
    email           VARCHAR(150)  NOT NULL,
    subject         VARCHAR(200)  NOT NULL,
    content         TEXT          NOT NULL,
    is_read         TINYINT(1)    NOT NULL DEFAULT 0,
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_messages_is_read (is_read),
    INDEX idx_messages_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 2. CONTACT INFORMATION TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS contact_info (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name       VARCHAR(100)  NOT NULL,
    email           VARCHAR(150)  NOT NULL,
    phone           VARCHAR(30),
    location        VARCHAR(200),
    linkedin_url    VARCHAR(300),
    github_url      VARCHAR(300),
    website_url     VARCHAR(300),
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 3. ABOUT DATA TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS about_data (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    title               VARCHAR(100)  NOT NULL,
    bio                 TEXT          NOT NULL,
    bio_secondary       TEXT,
    language            VARCHAR(10)   NOT NULL DEFAULT 'en',
    years_experience    INT,
    projects_completed  INT,
    technologies        INT,
    certifications      INT,
    created_at          TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_about_language (language)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 4. FEEDBACK TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS feedback (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(100)  NOT NULL,
    email           VARCHAR(150)  NOT NULL,
    type            VARCHAR(30)   NOT NULL DEFAULT 'general',
    message         TEXT          NOT NULL,
    is_reviewed     TINYINT(1)    NOT NULL DEFAULT 0,
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_feedback_is_reviewed (is_reviewed),
    INDEX idx_feedback_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 5. INTERACTION LOGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS interaction_logs (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    action_type     VARCHAR(50)   NOT NULL,
    details         VARCHAR(500),
    ip_address      VARCHAR(50),
    user_agent      VARCHAR(300),
    message_id      BIGINT,
    feedback_id     BIGINT,
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_interaction_action (action_type),
    INDEX idx_interaction_message (message_id),
    INDEX idx_interaction_feedback (feedback_id),
    CONSTRAINT fk_interaction_message FOREIGN KEY (message_id)  REFERENCES messages(id)  ON DELETE SET NULL,
    CONSTRAINT fk_interaction_feedback FOREIGN KEY (feedback_id) REFERENCES feedback(id)  ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Contact Info
INSERT INTO contact_info (full_name, email, phone, location, linkedin_url, github_url, website_url)
VALUES (
    'Medine Sultan',
    'hello@medinesultan.dev',
    '+90 5XX XXX XXXX',
    'Istanbul, Turkey',
    'https://linkedin.com/in/medinesultan',
    'https://github.com/medinesultan',
    'https://medinesultan.dev'
);

-- About Data (English)
INSERT INTO about_data (title, bio, bio_secondary, language, years_experience, projects_completed, technologies, certifications)
VALUES (
    'Computer Engineer',
    'I am a passionate Computer Engineer dedicated to continuous self-improvement and technical excellence. With a strong foundation in software architecture, system design, and modern development practices, I transform complex challenges into elegant, scalable solutions.',
    'My engineering philosophy is rooted in discipline, clean code principles, and a relentless pursuit of knowledge. I believe in building systems that are not only functional but also maintainable, performant, and future-proof.',
    'en',
    3, 20, 15, 5
);

-- About Data (Turkish)
INSERT INTO about_data (title, bio, bio_secondary, language, years_experience, projects_completed, technologies, certifications)
VALUES (
    'Bilgisayar Mühendisi',
    'Sürekli kendini geliştirmeye ve teknik mükemmelliğe adanmış tutkulu bir Bilgisayar Mühendisiyim. Yazılım mimarisi, sistem tasarımı ve modern geliştirme pratiklerinde güçlü bir temele sahip olarak, karmaşık zorlukları zarif ve ölçeklenebilir çözümlere dönüştürüyorum.',
    'Mühendislik felsefem disiplin, temiz kod ilkeleri ve bilginin amansız takibine dayanır. Yalnızca işlevsel değil, aynı zamanda sürdürülebilir, performanslı ve geleceğe yönelik sistemler inşa etmeye inanıyorum.',
    'tr',
    3, 20, 15, 5
);

-- Sample Messages
INSERT INTO messages (name, email, subject, content)
VALUES
    ('Ali Yilmaz', 'ali@example.com', 'Project Collaboration', 'I would love to discuss a potential collaboration on a cloud infrastructure project.'),
    ('Sarah Johnson', 'sarah@example.com', 'Job Opportunity', 'We have an exciting senior engineer position that matches your profile perfectly.');

-- Sample Feedback
INSERT INTO feedback (name, email, type, message)
VALUES
    ('Mehmet Demir', 'mehmet@example.com', 'compliment', 'Excellent portfolio! The design is very professional and impressive.'),
    ('Emma Wilson', 'emma@example.com', 'suggestion', 'Consider adding a blog section to share your technical insights.');

-- Sample Interaction Logs
INSERT INTO interaction_logs (action_type, details)
VALUES
    ('PAGE_VIEW', 'Homepage viewed'),
    ('MESSAGE_SENT', 'Message from Ali Yilmaz: Project Collaboration'),
    ('FEEDBACK_SUBMITTED', 'Feedback (compliment) from Mehmet Demir');
