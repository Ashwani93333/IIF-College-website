# Project Workflow Document (PWD)

**Project Name:** Enterprise College Web Portal & Administrative Management System  
**Client Institution:** IIF College of Commerce and Management Studies (IIFCCMS)  
**Governing Body:** IIF Trust | CCSU Affiliated (Codes: BBA-454, B.Com-472, B.A.-478)  
**Technical Architecture:** React 18 + Vite | Java 21 & Spring Boot 3.x / Node REST Engine | PostgreSQL 16  
**Document Version:** 2.0.0 (Production Specification)  
**Target Audience:** Engineering Leads, Full-Stack Developers, QA Engineers, DevOps  

---

## 1. Architectural System Overview

The system adopts a decoupled **Client-Server Architecture** featuring two distinct frontend application layers (Public Portal and Admin Panel) powered by a unified, high-performance REST API backend backed by PostgreSQL.

```
                              ┌───────────────────────────────────┐
                              │     Client Browser / Mobile       │
                              └─────────────────┬─────────────────┘
                                                │
                      ┌─────────────────────────┴─────────────────────────┐
                      ▼                                                   ▼
        ┌───────────────────────────┐                       ┌───────────────────────────┐
        │       Public Portal       │                       │   Secured Admin Portal    │
        │   (React 18 + Vite SPA)   │                       │   (React 18 + Vite SPA)   │
        │  * Public Information     │                       │  * CMS & Content Editor   │
        │  * Admissions Application │                       │  * Lead & Application CRM │
        │  * Fee & Scholarship Calc │                       │  * RBAC & Site Config     │
        └─────────────┬─────────────┘                       └─────────────┬─────────────┘
                      │                                                   │
                      │ REST / JSON (HTTP Public)                         │ REST / JSON (JWT Bearer)
                      ▼                                                   ▼
        ┌───────────────────────────────────────────────────────────────────────────────┐
        │                         Backend REST API (Port: 8080)                         │
        │                                                                               │
        │  ┌───────────────────────┐ ┌───────────────────────┐ ┌─────────────────────┐  │
        │  │   Security & Auth     │ │   REST Controllers    │ │   Global Handler    │  │
        │  │  (JWT Filter & CORS)  │ │ (Public & Admin APIs) │ │   & Validation      │  │
        │  └──────────┬────────────┘ └──────────┬────────────┘ └──────────┬──────────┘  │
        │             │                         │                         │             │
        │             ▼                         ▼                         ▼             │
        │  ┌─────────────────────────────────────────────────────────────────────────┐  │
        │  │                        Service Layer (Business Logic)                   │  │
        │  │  * AdmissionService  * NoticeService  * CourseService  * AuthService    │  │
        │  │  * EmailService      * StorageService * MediaService   * UserService    │  │
        │  └────────────────────────────────────┬────────────────────────────────────┘  │
        │                                       │                                       │
        │                                       ▼                                       │
        │  ┌─────────────────────────────────────────────────────────────────────────┐  │
        │  │                         Data Access Layer (ORM / SQL)                   │  │
        │  │                           HikariCP Connection Pool                      │  │
        │  └────────────────────────────────────┬────────────────────────────────────┘  │
        └───────────────────────────────────────┼───────────────────────────────────────┘
                                                │
                                                ▼ (JDBC / TLS)
        ┌───────────────────────────────────────────────────────────────────────────────┐
        │                          PostgreSQL 16 Relational DB                          │
        │  * users / roles       * notices / categories      * courses / subjects       │
        │  * applications        * inquiries                 * faculty / departments    │
        │  * media_gallery       * hero_slides / highlights  * site_configurations      │
        │  * testimonials        * governance_members        * audit_logs               │
        └───────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Dynamic vs. Static Data Segregation Policy

To balance maximum administrative control with blazing portal load speeds (sub-1.2s FCP):

| Category | Data Domain | Implementation Mechanism | Justification |
| :--- | :--- | :--- | :--- |
| **Strictly Dynamic** | Admissions & Student Leads | PostgreSQL Database + REST APIs (`/api/v1/admissions`) | Real-time candidate applications, verification statuses, counselor notes, CSV export. |
| **Strictly Dynamic** | Courses & Syllabus | PostgreSQL Database + REST APIs (`/api/v1/courses`) | Annual fee revisions, seat capacity adjustments, syllabus PDF updates, Admissions Open toggle. |
| **Strictly Dynamic** | Notices & Exam Circulars | PostgreSQL Database + REST APIs (`/api/v1/notices`) | Urgent exam timetables, holiday circulars, pinned notices requiring immediate public visibility. |
| **Strictly Dynamic** | Faculty Directory | PostgreSQL Database + REST APIs (`/api/v1/faculty`) | New teacher appointments, designations, qualification updates. |
| **Strictly Dynamic** | Media Gallery & Hero Slider | PostgreSQL Database + REST APIs (`/api/v1/media`) | Promotional banners, campus event photography, activity highlights. |
| **Strictly Dynamic** | Testimonials & Governance | PostgreSQL Database + REST APIs (`/api/v1/governance`) | Student testimonials, Board of Governors, Managing Committee roster updates. |
| **Strictly Dynamic** | Site Settings & Ticker | PostgreSQL Database + REST APIs (`/api/v1/settings`) | Flashing top alert marquee ticker, emergency contact numbers, WhatsApp helpline, emails. |
| **Strictly Static** | Institutional Heritage | Bundled High-Speed Static Frontend Code | Inception year (1987), parent trust history, permanent philanthropic vision. |
| **Strictly Static** | Statutory Affiliations | Bundled High-Speed Static Frontend Code | CCSU College Code (472), BBA (454), B.Com (472), B.A. (478) statutory numbers. |
| **Strictly Static** | Legal & UI Shell Assets | Bundled High-Speed Static Frontend Code | Copyright notices, terms of service, layout navigation structure, brand SVG logos. |

---

## 3. PostgreSQL Relational Database Schema & Data Dictionary

### 3.1 Entity Relationship Overview
```
   ┌───────────┐         ┌───────────────┐         ┌──────────────┐
   │   roles   │◄───────►│  user_roles   │◄───────►│    users     │
   └───────────┘         └───────────────┘         └──────┬───────┘
                                                          │ 1
                                                          │ creates
                                                          ▼ *
   ┌───────────────────────┐                       ┌──────────────┐
   │   notice_categories   │◄─────────────────────►│   notices    │
   └───────────────────────┘                       └──────────────┘

   ┌───────────┐ 1       * ┌───────────────┐
   │  courses  │◄─────────►│   subjects    │
   └─────┬─────┘           └───────────────┘
         │ 1
         │ receives
         ▼ *
   ┌───────────────┐
   │ applications  │
   └───────────────┘

   ┌───────────────┐ 1   * ┌───────────────┐
   │  departments  │◄─────►│    faculty    │
   └───────────────┘       └───────────────┘

   ┌───────────────┐       ┌───────────────┐       ┌───────────────────────┐
   │ media_gallery │       │  hero_slides  │       │  site_configurations  │
   └───────────────┘       └───────────────┘       └───────────────────────┘
```

### 3.2 Full DDL Table Definitions
```sql
-- Roles & Users
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL -- 'ROLE_SUPER_ADMIN', 'ROLE_ACADEMIC_ADMIN', 'ROLE_ADMISSION_OFFICER'
);

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE user_roles (
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id INT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- Academic Courses & Syllabi
CREATE TABLE courses (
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

CREATE TABLE subjects (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    semester_number INT NOT NULL,
    subject_code VARCHAR(30) NOT NULL,
    subject_name VARCHAR(150) NOT NULL,
    credits INT DEFAULT 4,
    paper_type VARCHAR(50) DEFAULT 'Theory'
);

-- Admissions Applications
CREATE TABLE applications (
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
    status VARCHAR(30) DEFAULT 'SUBMITTED' NOT NULL, -- 'SUBMITTED', 'UNDER_REVIEW', 'DOCS_VERIFIED', 'APPROVED', 'REJECTED'
    counselor_notes TEXT,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Real-Time Notices & Circulars
CREATE TABLE notice_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL -- 'Academic', 'Examination', 'Admission', 'General', 'Press Releases'
);

CREATE TABLE notices (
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

-- Faculty Directory
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL -- 'Management', 'Commerce', 'Humanities'
);

CREATE TABLE faculty (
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

-- Media Gallery & Landing Sliders
CREATE TABLE media_gallery (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    caption TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE hero_slides (
    id BIGSERIAL PRIMARY KEY,
    tag VARCHAR(100),
    caption VARCHAR(255),
    bg_image_url VARCHAR(500) NOT NULL,
    display_order INT DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL
);

-- Inquiries Desk
CREATE TABLE inquiries (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone_number VARCHAR(15) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(30) DEFAULT 'NEW' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Global Site Configuration
CREATE TABLE site_configurations (
    config_key VARCHAR(100) PRIMARY KEY,
    config_value TEXT NOT NULL,
    description VARCHAR(255),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

---

## 4. RESTful API Endpoint Specifications

### 4.1 Public Endpoints (Accessible without authentication)

| Method | Endpoint | Description | Request / Query Parameters |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/public/courses` | Fetch all active academic programs | Optional `?code=BBA-454` |
| `GET` | `/api/v1/public/courses/{courseCode}` | Get course detail & semester syllabus | Path: `courseCode` |
| `POST` | `/api/v1/public/admissions/apply` | Submit new admission application | JSON: Candidate & Academic payload |
| `GET` | `/api/v1/public/admissions/status/{appId}`| Track application status | Path: `appId` |
| `GET` | `/api/v1/public/notices` | List active notices (paginated/filtered) | `?category=Examination` |
| `GET` | `/api/v1/public/notices/pinned` | Fetch high-priority pinned notices | None |
| `GET` | `/api/v1/public/faculty` | List faculty by department | `?departmentId=1` |
| `GET` | `/api/v1/public/gallery` | Retrieve media gallery photos | `?category=Campus` |
| `GET` | `/api/v1/public/hero-slides` | Retrieve dynamic hero banner slides | None |
| `POST` | `/api/v1/public/inquiries` | Submit general inquiry | JSON: Name, Email, Phone, Message |
| `GET` | `/api/v1/public/configurations` | Fetch public college info/helpline/ticker | None |

### 4.2 Authentication & Security Endpoints

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Authenticate user & return JWT tokens | Public |
| `POST` | `/api/v1/auth/refresh-token` | Renew expired Access Token | Valid Refresh Token |
| `GET` | `/api/v1/auth/me` | Fetch authenticated user profile & roles | Bearer Token |
| `POST` | `/api/v1/auth/logout` | Invalidate active user session | Bearer Token |

### 4.3 Admin CMS Endpoints (Secured by JWT & Role)

| Method | Endpoint | Description | Permitted Roles |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/admin/dashboard/stats` | High-level KPI metrics & chart data | All Admins |
| `GET` | `/api/v1/admin/admissions` | Filter & paginate all applications | `SUPER_ADMIN`, `ADMISSION_OFFICER` |
| `GET` | `/api/v1/admin/admissions/{id}` | Detailed candidate profile view | `SUPER_ADMIN`, `ADMISSION_OFFICER` |
| `PATCH` | `/api/v1/admin/admissions/{id}/status` | Update application status & remarks | `SUPER_ADMIN`, `ADMISSION_OFFICER` |
| `GET` | `/api/v1/admin/admissions/export` | Export filtered list to Excel/CSV | `SUPER_ADMIN`, `ADMISSION_OFFICER` |
| `POST` | `/api/v1/admin/courses` | Create new course/program | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `PUT` | `/api/v1/admin/courses/{id}` | Update course, fees, or seat intake | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `PATCH` | `/api/v1/admin/courses/{id}/toggle-admissions` | Toggle Admissions Open status | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `POST` | `/api/v1/admin/notices` | Publish circular (with file upload) | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `PUT` | `/api/v1/admin/notices/{id}` | Edit notice title, date, or pin status | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `DELETE` | `/api/v1/admin/notices/{id}` | Archive / delete notice | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `POST` | `/api/v1/admin/faculty` | Add new faculty profile with photo | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `PUT` | `/api/v1/admin/faculty/{id}` | Update faculty details | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `DELETE` | `/api/v1/admin/faculty/{id}` | Deactivate faculty profile | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `POST` | `/api/v1/admin/gallery` | Upload media photos to gallery | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `DELETE` | `/api/v1/admin/gallery/{id}` | Remove media photo | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `POST` | `/api/v1/admin/hero-slides` | Add dynamic banner slide | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `PUT` | `/api/v1/admin/hero-slides/{id}` | Update banner slide | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `DELETE` | `/api/v1/admin/hero-slides/{id}` | Delete banner slide | `SUPER_ADMIN`, `ACADEMIC_ADMIN` |
| `PUT` | `/api/v1/admin/configurations` | Update institutional contact/helpline/ticker | `SUPER_ADMIN` |
| `GET` | `/api/v1/admin/inquiries` | View all public inquiries | `SUPER_ADMIN`, `ADMISSION_OFFICER` |

---

## 5. Visual Consistency & Layout Alignment Standard

1. **Grid Container Rules**:
   - Every grid section (Courses, Notices, Highlights, Faculty, Statistics) uses `align-items: stretch` so all sibling cards render at identical heights regardless of dynamic text length.
   - Flex card layouts use `display: flex; flex-direction: column;` with description bodies having `flex: 1 1 auto;` and footer CTAs fixed at the bottom baseline.
2. **Universal Theme Palette**:
   - Base Brand Colors: Deep Navy (`#062a36`), Academic Teal (`#0d5c75`), Regal Gold (`#c59b27`), Slate Off-White (`#f8fafc`).
   - Highlight Background: `#D1FFBD` (Very Light Mint Green) strategically styled on landing highlights, badge accents, and feature banners.
