# Institutional College Web Portal & Administrative Management System

[![Java](https://img.shields.io/badge/Java-21-orange.svg?logo=openjdk)](https://openjdk.org/projects/jdk/21/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2+-brightgreen.svg?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18+-blue.svg?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8+-purple.svg?logo=vite)](https://vitejs.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16+-blue.svg?logo=postgresql)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)

An enterprise-grade, high-performance web portal and comprehensive Content Management & Admissions Secretariat System engineered for **IIF College of Commerce and Management Studies (IIFCCMS)** (Affiliated to Chaudhary Charan Singh University, Meerut; NAAC A++ Accredited; College Codes: **BBA: 454, B.Com: 472, B.A.: 478**; Governing Body: IIF Trust / Indian Institute of Finance Estd. 1987).

---

## 🛠 Technology Stack

### Frontend (Client Tier)
- **Framework & Bundler:** **React 18** powered by **Vite 8** (Lightning-fast Hot Module Replacement, optimized ES module compilation, minimal bundle size).
- **Styling & UI Components:** Modern Responsive CSS3 Variables, CSS Grid / Flexbox with strict vertical and horizontal baseline alignment, Lucide React Icons.
- **Routing:** React Router DOM v6 (declarative client-side routing with protected admin layouts).
- **State Management & Dynamic Hydration:** Centralized `AppContext` and `AuthContext` supporting real-time local caching and instant synchronization with backend REST APIs.
- **PDF Generation & Export:** html2pdf.js / jsPDF engine for issuing Provisional Admission Acknowledgement Slips.

### Backend (Server Tier)
- **Runtime & Architecture:** **Java 21 (LTS)** / Spring Boot 3.x REST API Engine.
  - **Spring Security 6:** Stateless JWT (JSON Web Token) authentication with BCrypt password hashing.
  - **Spring Data JPA & Hibernate:** Object-Relational Mapping (ORM) and dynamic criteria queries.
  - **HikariCP:** Ultra-fast, low-overhead database connection pooling.
  - **Hibernate Validator:** Comprehensive JSR-380 bean validation.
- **Database Migrations:** Flyway schema migration scripts (`db/migration`).

### Persistence Tier (Database)
- **Database:** **PostgreSQL 16+** (Relational, ACID-compliant, robust foreign-key integrity, indexed query performance).

---

## 🌐 Dynamic vs. Static Architecture

The system enforces a clean data segregation policy:
1. **Dynamic Endpoints (Admin Controlled + Public Real-Time Binding)**:
   - **Admissions CRM**: Application tracking, candidate verification, status changes (`SUBMITTED`, `UNDER_REVIEW`, `APPROVED`, `REJECTED`), counselor remarks, and CSV export.
   - **Academic Programs & Syllabi**: Course details, annual tuition fees, seat capacities, semester subject lists, syllabus PDFs, and Admissions Open/Closed toggles.
   - **Notices & Circulars**: Academic notifications, exam schedules, recruitment circulars, and pinned announcements.
   - **Faculty Directory**: Faculty profiles, departmental designations, educational credentials, and photographs.
   - **Media & Landing CMS**: Hero visual sliders, campus activity highlights, and category-filtered photo gallery.
   - **Governance & Compliance**: Board of Governors, Managing Committee, Advisory Council, CCSU Approvals, and Public Disclosures.
   - **Global Site Configuration**: Top scrolling announcement marquee ticker, emergency helplines, WhatsApp admissions support, and official contact emails.
2. **Static Architecture (High Speed / No Redundant APIs)**:
   - Permanent 35+ year group heritage (Indian Institute of Finance Estd. 1987).
   - Statutory university affiliations (CCSU Meerut College Code 472).
   - Fixed legal disclaimers, brand logos, and UI shell icons.

---

## 🔐 Administrative Role-Based Access Control (RBAC)

The administrative panel features secure role-based access:

| Role | Role Code | Responsibilities & Access Scope |
| :--- | :--- | :--- |
| **Super Administrator** | `ROLE_SUPER_ADMIN` | Unrestricted control over global settings, announcement marquee, user accounts, admissions CRM, academic catalog, media, and audit logs. |
| **Academic Administrator** | `ROLE_ACADEMIC_ADMIN` | Direct control over courses, syllabus structures, exam circulars, official notices, and faculty directories. |
| **Admission Officer** | `ROLE_ADMISSION_OFFICER` | Reviewing incoming student applications, verifying 12th marks, updating admission statuses, logging counselor remarks, and exporting leads. |

### Default Administrative Accounts (Demo / Initial Setup)
- **Super Administrator:** `admin@iifccms.edu.in` | `Admin@2026!Secure`
- **Academic Cell:** `academics@iifccms.edu.in` | `Academic@2026!`
- **Admissions Desk:** `admissions@iifccms.edu.in` | `Admission@2026!`

---

## 🎨 Design & Alignment System

- **Universal Grid Alignment**: All cards (Courses, Notices, Highlights, Faculty, Statistics) are strictly aligned horizontally and vertically using uniform grid templates and flex stretch. Card content, descriptions, and action buttons maintain uniform baselines.
- **Theme Palette**:
  - Primary Navy: `#062a36`
  - Academic Teal: `#0d5c75`
  - Regal Gold: `#c59b27`
  - Slate White: `#f8fafc`
  - Highlight Accent: `#D1FFBD` (Very Light Mint Green) for designated landing highlight sections and badges.

---

## 🚀 Getting Started & Execution

### 1. Frontend Web Portal
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
# Portal accessible at http://localhost:5173
# Admin Panel accessible at http://localhost:5173/admin/login

# Production build
npm run build
```

### 2. Backend REST API
```bash
# Navigate to backend
cd backend

# Configure database credentials in application.yml or environment variables:
# SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/iifccms_db
# SPRING_DATASOURCE_USERNAME=postgres
# SPRING_DATASOURCE_PASSWORD=your_password

# Build and run with Maven / Java 21
mvn clean install
mvn spring-boot:run
# REST API active at http://localhost:8080/api/v1
```

---

## 📁 Repository Structure

```
IIF-College-website/
├── backend/                             # Java 21 & Spring Boot REST API
│   ├── src/main/java/com/iifccms/portal/
│   │   ├── controller/                  # REST Controllers (Auth, Public, Admin)
│   │   └── PortalApplication.java       # Spring Boot main class
│   ├── src/main/resources/
│   │   ├── db/migration/                # Flyway SQL schema migrations
│   │   └── application.yml              # Database, JWT, and server configs
│   └── pom.xml                          # Maven build dependencies
├── frontend/                            # React 18 + Vite SPA
│   ├── src/
│   │   ├── assets/                      # Institutional imagery and PDFs
│   │   ├── components/public/           # Navbar, HeroSlider, Footer, NoticeBoard
│   │   ├── context/                     # AppContext & AuthContext
│   │   ├── data/mockData.js             # Initial state fixtures and data models
│   │   ├── pages/                       # Public pages (Home, About, Courses, Admissions)
│   │   └── pages/admin/                 # Secured Admin CMS pages
│   ├── index.html                       # HTML5 entry point
│   └── package.json                     # Vite and React dependencies
├── instruction.md                       # Design, alignment, and dynamic vs static specs
├── PRD.md                               # Product Requirements Document
├── PWD.md                               # Project Workflow Document & API Specs
├── progress.md                          # Implementation progress tracker
├── proposal.md                          # Institutional pitch deck
└── README.md                            # Comprehensive project overview
```

---

*Engineered by IIFCCMS Web Development Cell & Secretariat.*
