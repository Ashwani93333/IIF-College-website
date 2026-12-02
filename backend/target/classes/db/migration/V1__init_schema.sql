-- =========================================================================
-- IIFCCMS College Portal & Secretariat Schema Initializer (V1)
-- Database: PostgreSQL 16+
-- =========================================================================

-- 1. Roles & Users
CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS user_roles (
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id INT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- 2. Academic Courses & Syllabi
CREATE TABLE IF NOT EXISTS courses (
    id BIGSERIAL PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    title VARCHAR(150) NOT NULL,
    short_description TEXT,
    full_description TEXT NOT NULL,
    duration_years INT NOT NULL DEFAULT 3,
    total_semesters INT NOT NULL DEFAULT 6,
    eligibility_criteria TEXT NOT NULL,
    seat_intake INT NOT NULL,
    annual_tuition_fee NUMERIC(10, 2) NOT NULL,
    other_charges NUMERIC(10, 2) DEFAULT 0.00,
    syllabus_pdf_url VARCHAR(500),
    is_admissions_open BOOLEAN DEFAULT TRUE NOT NULL,
    display_order INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS subjects (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    semester_number INT NOT NULL,
    subject_code VARCHAR(30) NOT NULL,
    subject_name VARCHAR(150) NOT NULL,
    credits INT DEFAULT 4,
    paper_type VARCHAR(50) DEFAULT 'Theory'
);

-- 3. Admissions Applications
CREATE TABLE IF NOT EXISTS applications (
    id BIGSERIAL PRIMARY KEY,
    application_id VARCHAR(50) UNIQUE NOT NULL,
    course_id BIGINT NOT NULL REFERENCES courses(id),
    full_name VARCHAR(120) NOT NULL,
    gender VARCHAR(20) NOT NULL,
    date_of_birth DATE NOT NULL,
    category VARCHAR(30) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone_number VARCHAR(15) NOT NULL,
    parent_name VARCHAR(120) NOT NULL,
    parent_phone VARCHAR(15) NOT NULL,
    address_line TEXT NOT NULL,
    city VARCHAR(80) NOT NULL,
    state VARCHAR(80) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    tenth_percentage NUMERIC(5, 2) NOT NULL,
    twelfth_board VARCHAR(100) NOT NULL,
    twelfth_percentage NUMERIC(5, 2) NOT NULL,
    twelfth_stream VARCHAR(50) NOT NULL,
    scholarship_applied VARCHAR(50),
    scholarship_percentage NUMERIC(5, 2) DEFAULT 0.00,
    status VARCHAR(30) DEFAULT 'SUBMITTED' NOT NULL,
    counselor_notes TEXT,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 4. Real-Time Notices & Circulars
CREATE TABLE IF NOT EXISTS notice_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS notices (
    id BIGSERIAL PRIMARY KEY,
    category_id INT NOT NULL REFERENCES notice_categories(id),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(300) UNIQUE NOT NULL,
    content TEXT NOT NULL,
    attachment_url VARCHAR(500),
    is_pinned BOOLEAN DEFAULT FALSE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    publish_date DATE NOT NULL,
    expiry_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 5. Faculty & Department Directory
CREATE TABLE IF NOT EXISTS departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS faculty (
    id BIGSERIAL PRIMARY KEY,
    department_id INT NOT NULL REFERENCES departments(id),
    full_name VARCHAR(120) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    qualifications VARCHAR(255) NOT NULL,
    email VARCHAR(120),
    bio TEXT,
    photo_url VARCHAR(500),
    display_priority INT DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL
);

-- 6. Media Gallery & Hero Slides
CREATE TABLE IF NOT EXISTS media_gallery (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    caption TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS hero_slides (
    id BIGSERIAL PRIMARY KEY,
    tag VARCHAR(100),
    caption VARCHAR(255),
    bg_image_url VARCHAR(500) NOT NULL,
    display_order INT DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL
);

-- 7. Governance Members (Board of Governors, Managing Committee, Advisory Council)
CREATE TABLE IF NOT EXISTS governance_members (
    id BIGSERIAL PRIMARY KEY,
    committee_type VARCHAR(50) NOT NULL, -- 'board-of-governors', 'managing-committee', 'advisory-council'
    full_name VARCHAR(150) NOT NULL,
    role_badge VARCHAR(100) NOT NULL,
    subtitle VARCHAR(255),
    description TEXT,
    photo_url VARCHAR(500),
    display_order INT DEFAULT 0 NOT NULL,
    is_lead BOOLEAN DEFAULT FALSE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 8. Student & Alumni Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
    id BIGSERIAL PRIMARY KEY,
    student_name VARCHAR(120) NOT NULL,
    role_or_category VARCHAR(100) NOT NULL, -- 'Student', 'Alumni', 'Dignitary', 'Employer'
    program VARCHAR(100),
    company_or_designation VARCHAR(200),
    quote_text TEXT NOT NULL,
    photo_url VARCHAR(500),
    display_order INT DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 9. General Inquiries Desk
CREATE TABLE IF NOT EXISTS inquiries (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone_number VARCHAR(15) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(30) DEFAULT 'NEW' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 10. Global Site Configuration
CREATE TABLE IF NOT EXISTS site_configurations (
    config_key VARCHAR(100) PRIMARY KEY,
    config_value TEXT NOT NULL,
    description VARCHAR(255),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- =========================================================================
-- INITIAL SEED DATA
-- =========================================================================

-- Roles
INSERT INTO roles (id, name) VALUES 
(1, 'ROLE_SUPER_ADMIN'),
(2, 'ROLE_ACADEMIC_ADMIN'),
(3, 'ROLE_ADMISSION_OFFICER')
ON CONFLICT (id) DO NOTHING;

-- Default Super Admin User (Password: Admin@IIFCCMS2026!)
-- BCrypt: $2a$10$w8LqBqJj07/Fk/k1k.V66OHxV6rC2F1iL3O7GvV.z.Lq8GzX6L8gW
INSERT INTO users (id, username, email, password_hash, full_name, is_active) VALUES 
(1, 'admin', 'admin@iifccms.edu.in', '$2a$10$w8LqBqJj07/Fk/k1k.V66OHxV6rC2F1iL3O7GvV.z.Lq8GzX6L8gW', 'IIFCCMS System Administrator', TRUE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO user_roles (user_id, role_id) VALUES 
(1, 1)
ON CONFLICT (user_id, role_id) DO NOTHING;

-- Notice Categories
INSERT INTO notice_categories (id, name) VALUES 
(1, 'Academic'),
(2, 'Examination'),
(3, 'Admission'),
(4, 'General'),
(5, 'Press Releases')
ON CONFLICT (id) DO NOTHING;

-- Initial Notices
INSERT INTO notices (id, category_id, title, slug, content, is_pinned, is_active, publish_date) VALUES 
(1, 3, 'Admissions Open for Academic Session 2026-27 (B.Com, BBA, B.A.)', 'admissions-open-2026-27', 'Applications are invited from eligible candidates for admission into B.Com, B.B.A., and B.A. courses under NEP 2020 at IIFCCMS Greater Noida.', TRUE, TRUE, CURRENT_DATE),
(2, 2, 'CCSU Odd Semester Examination Schedule Notification', 'ccsu-odd-semester-exam-schedule', 'Chaudhary Charan Singh University, Meerut has released the official timetable for the upcoming semester examinations for affiliated college code 472.', TRUE, TRUE, CURRENT_DATE),
(3, 1, 'National Education Policy (NEP 2020) Multidisciplinary Curriculum Blueprint', 'nep-2020-multidisciplinary-framework', 'Comprehensive guidelines on major, minor, and skill enhancement vocational courses as structured for BBA and B.Com undergraduate programs.', FALSE, TRUE, CURRENT_DATE)
ON CONFLICT (id) DO NOTHING;

-- Departments
INSERT INTO departments (id, name) VALUES 
(1, 'Management Studies'),
(2, 'Commerce & Accounting'),
(3, 'Humanities & Social Sciences')
ON CONFLICT (id) DO NOTHING;

-- Academic Courses
INSERT INTO courses (id, course_code, title, short_description, full_description, duration_years, total_semesters, eligibility_criteria, seat_intake, annual_tuition_fee, other_charges, is_admissions_open, display_order) VALUES 
(1, 'BBA-454', 'Bachelor of Business Administration (B.B.A.)', 'Comprehensive 3-year undergraduate managerial program affiliated to CCS University Meerut (College Code 454).', 'The B.B.A. program at IIFCCMS equips students with core business administration knowledge, analytical competence, financial acumen, and leadership capabilities under NEP 2020 framework.', 3, 6, '10+2 / Intermediate passed with minimum 45% marks (40% for SC/ST) from any recognized educational board.', 120, 65000.00, 5000.00, TRUE, 1),
(2, 'BCOM-472', 'Bachelor of Commerce (B.Com)', 'Premier 3-year undergraduate commerce program affiliated to CCS University Meerut (College Code 472).', 'The B.Com program offers deep foundational training in corporate accounting, financial systems, taxation, business law, and auditing, preparing students for CA, CS, and corporate careers.', 3, 6, '10+2 / Intermediate passed with Commerce or Mathematics/Economics with minimum 40% marks from a recognized board.', 180, 48000.00, 4000.00, TRUE, 2),
(3, 'BA-478', 'Bachelor of Arts (B.A.)', 'Holistic 3-year liberal arts and humanities program affiliated to CCS University Meerut (College Code 478).', 'The B.A. program provides multidisciplinary education in Economics, English, Political Science, and Sociology with an emphasis on research, critical thinking, and competitive exam preparation.', 3, 6, '10+2 / Intermediate passed from any stream with minimum 33% marks from a recognized board.', 120, 32000.00, 3000.00, TRUE, 3)
ON CONFLICT (id) DO NOTHING;

-- Site Configurations
INSERT INTO site_configurations (config_key, config_value, description) VALUES 
('emergency_helpline', '+91 98119 71002', 'Central emergency secretariat helpline'),
('admission_whatsapp', '+91 98115 37057', 'WhatsApp admissions counseling desk'),
('official_email', 'info@iifccms.edu.in', 'Official institutional email address'),
('college_code_bba', '454', 'CCSU Affiliation Code for BBA Program'),
('college_code_bcom', '472', 'CCSU Affiliation Code for B.Com Program'),
('college_code_ba', '478', 'CCSU Affiliation Code for B.A. Program'),
('marquee_alert_text', 'ADMISSIONS OPEN FOR SESSION 2026-27 | BBA (CODE: 454) | B.COM (CODE: 472) | B.A. (CODE: 478) - AFFILIATED TO CCS UNIVERSITY, MEERUT (NAAC A++)', 'Flashing ticker at the top of portal'),
('campus_address', 'Plot 45A, Knowledge Park III, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh - 201310', 'Official campus address')
ON CONFLICT (config_key) DO NOTHING;

-- Governance Members Seed Data (Board of Governors, Managing Committee, Advisory Council)
INSERT INTO governance_members (committee_type, full_name, role_badge, subtitle, description, display_order, is_lead) VALUES 
('board-of-governors', 'Prof. (Dr.) J.D. Agarwal', 'Chief Patron & Founder', 'Senior Financial Economist | Former Faculty: SRCC, IIT Delhi, Cleveland State Univ (USA)', 'Renowned authority in Finance and Economics, recipient of SIAU-Hungary D.Litt. and Lifetime Achievement awards, guiding academic excellence, research culture, and strategic institutional autonomy.', 1, TRUE),
('board-of-governors', 'Prof. Manju Agarwal', 'President / Chairperson', 'Founding Trustee, IIFCCMS', 'Co-founder and trustee steering administrative policies, student welfare schemes, campus community initiatives, and values-based holistic education.', 2, FALSE),
('board-of-governors', 'Prof. Aman Agarwal', 'Director & Secretary', 'Director & Professor of Finance | International Economic Consultant', 'Global economic researcher, editor of Finance India, advising national and international trade and economic councils, spearheading global partnerships and curriculum modernization.', 3, FALSE),
('board-of-governors', 'Dr. B. P. Dhaka', 'Vice Chairman', 'Former Secretary General, PHD Chamber of Commerce & Industry (PHDCCI)', 'Seasoned industry administrator aligning academic pedagogy with corporate expectations, MSME development, and national industry consortiums.', 4, FALSE),
('board-of-governors', 'Prof. (Dr.) Sudhir K. Jain', 'Senior Academic Governor', 'Former Professor & Head, Dept. of Management Studies, IIT Delhi', 'Veteran academician in intellectual property rights, technology management, and entrepreneurial development, fostering high-impact research standards.', 5, FALSE),
('board-of-governors', 'Prof. (Dr.) Saurabh Agarwal', 'Principal & Member Secretary', 'Principal & Professor of Management, IIFCCMS', 'Doctorate in Management with expertise in decision sciences, business analytics, and NEP 2020 pedagogical integration, leading day-to-day academic and operational governance.', 6, FALSE),

('managing-committee', 'Professor Manju Agarwal', 'Chairman', 'Founding Trustee, IIFCCMS', 'Guiding institutional governance, financial planning, statutory compliance, and infrastructure stewardship at the Greater Noida campus.', 1, TRUE),
('managing-committee', 'Dr. B. P. Dhaka', 'Vice Chairman', 'Former Secretary General, PHDCCI', 'Driving industry-academia interfaces, corporate internships, executive mentorship, and trade body collaborations.', 2, FALSE),
('managing-committee', 'Prof. Aman Agarwal', 'Secretary', 'Director & Professor, Indian Institute of Finance', 'Managing academic coordination, international symposiums, research publications, and corporate liaison cells.', 3, FALSE),
('managing-committee', 'Prof. Deepak Bansal', 'Treasurer', 'Assistant Professor, Indian Institute of Finance', 'Overseeing fiscal management, internal audit procedures, student scholarship funds, and academic budget allocations.', 4, FALSE),
('managing-committee', 'Mr. Saurabh Sharma', 'Jt. Secretary', 'Senior Manager, EXL Service.com (India) Pvt Ltd', 'Corporate executive contributing industry best practices in data analytics, operational efficiency, and graduate campus placements.', 5, FALSE),
('managing-committee', 'Prof. (Dr.) Saurabh Agarwal', 'Principal & Member Secretary', 'Professor & Principal, IIFCCMS', 'Supervising university examination procedures, faculty development, curriculum delivery, and student code of conduct.', 6, FALSE),

('advisory-council', 'Prof. Sankarshan Basu', 'Academic Advisor', 'Professor, IIM Bangalore', 'Distinguished Professor of Finance and Accounting at IIM Bangalore, guiding quantitative finance curriculum, risk management pedagogy, and global academic research standards.', 1, FALSE),
('advisory-council', 'Prof. Gianluca Mattarocci', 'International Advisor', 'Associate Professor of Economics of Financial Intermediaries, University of Rome Tor Vergata', 'Renowned European scholar in banking, real estate finance, and financial intermediation advising on international curriculum benchmarking and cross-border academic collaborations.', 2, FALSE),
('advisory-council', 'Dr. Nitin Vora', 'Institutional Leader', 'Dean, GMERS Medical College Sola Ahmedabad and President, Gujarat Medical Council', 'Eminent educationist and healthcare administrator contributing strategic perspectives on institutional governance, ethics, and public sector leadership.', 3, FALSE),
('advisory-council', 'Mr. Chozha Naachiar Rajasekar', 'Industry & Trade Advisor', 'President, The Tamil Chamber of Commerce', 'Veteran chamber leader mentoring commerce and business students on trade policy, entrepreneurship development, and national industry-academia linkages.', 4, FALSE),
('advisory-council', 'Mr. Suman Jyoti Khaitan', 'Legal & Policy Advisor', 'Advocate, Founder & CEO Khaitan & Partners', 'Senior corporate and regulatory legal strategist advising on business law curricula, corporate governance frameworks, and statutory compliance standards.', 5, FALSE),
('advisory-council', 'Prof. H. K. Singh', 'Commerce Advisor', 'Professor, Faculty of Commerce, Banaras Hindu University (BHU)', 'Acclaimed commerce educator steering academic rigor in corporate accounting, managerial economics, and NEP 2020 undergraduate curriculum design.', 6, FALSE),
('advisory-council', 'Mr. Rakesh K Chitkara', 'Corporate Affairs Advisor', 'Senior Director Global Government Affairs South Asia Abbott Healthcare Pvt. Ltd.', 'Seasoned corporate affairs leader bridging regulatory policy, multinational leadership practices, and industry readiness programs for management graduates.', 7, FALSE),
('advisory-council', 'Prof. Namita Rajput', 'Academic & Social Advisor', 'Sri Aurobindo College, University of Delhi; President - UNHAD Foundation', 'Distinguished academician and social impact leader advancing commerce research, women leadership initiatives, and socially responsible management education.', 8, FALSE),
('advisory-council', 'Dr. Niti Nandini Chatnani', 'Finance & Alumni Advisor', 'Professor (Finance) & Head Division of Alumni Affairs, Indian Institute of Foreign Trade, New Delhi', 'Specialist in international finance, commodity derivatives, and alumni engagement guiding global trade perspectives and institutional alumni networks.', 9, FALSE),
('advisory-council', 'Dr. Kankipati Srinivasa Rao', 'Commerce & PG Advisor', 'Ph.D., Associate Professor of Commerce, Vivek Vardhini College of Arts, Commerce, Science & PG Studies (OSMANIA UNIVERSITY)', 'Dedicated commerce scholar advising on multidisciplinary undergraduate and postgraduate pedagogy, research mentoring, and academic quality assurance.', 10, FALSE),
('advisory-council', 'Mr. Rahul Shakya', 'Alumni Advisor', 'Assistant Manager, KPMG & IIF Alumni', 'Accomplished IIF alumnus bringing Big Four audit, advisory, and financial consulting insights to guide student career readiness and industry placements.', 11, FALSE),
('advisory-council', 'Mr. Amitanshu Vijayvargiya', 'Alumni Advisor', 'Delivery Lead, Acuity Knowledge Partners & IIF Alumni', 'Seasoned investment research and financial analytics professional mentoring students on global capital markets, financial modeling, and corporate expectations.', 12, FALSE);
