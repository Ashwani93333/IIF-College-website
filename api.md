# IIFCCMS College Portal & Admin Backend — Complete API Reference

**Base URL:** `http://localhost:8080/api/v1`  
**Swagger UI:** `http://localhost:8080/api/v1/swagger-ui.html`

> **Authentication Header (Required for all `/admin/**` endpoints):**  
> `Authorization: Bearer <accessToken>`

---

## 1. Authentication (`/auth`)

### 1.1 Admin Login
- **Endpoint:** `POST /api/v1/auth/login`
- **Request JSON:**
```json
{
  "username": "admin@gmail.com",
  "password": "<your administrator password>"
}
```
> No default password is published. On first startup the backend creates the
> `admin` account using `ADMIN_INITIAL_PASSWORD`, or generates a strong random
> password and logs it once. Share credentials out-of-band only.
- **Brute-force protection:** after **5** consecutive failed attempts the
  identifier is locked for **15 minutes** (`429 Too Many Requests`).
- **Response JSON (`200 OK`):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
  "tokenType": "Bearer",
  "username": "admin",
  "email": "admin@gmail.com",
  "fullName": "IIFCCMS System Administrator",
  "roles": ["ROLE_SUPER_ADMIN"]
}
```
- **Failure (`401 Unauthorized`):**
```json
{ "message": "Invalid credentials. Please verify your email and password." }
```

### 1.2 Get Current User
- **Endpoint:** `GET /api/v1/auth/me` *(requires `Authorization: Bearer <token>`)*
- **Response JSON (`200 OK`):**
```json
{
  "username": "admin",
  "email": "admin@gmail.com",
  "fullName": "IIFCCMS System Administrator",
  "roles": ["ROLE_SUPER_ADMIN"]
}
```

### 1.3 Auth Service Health
- **Endpoint:** `GET /api/v1/auth/status`
- **Response JSON (`200 OK`):**
```json
{
  "status": "UP",
  "service": "IIFCCMS Authentication Service",
  "security": "Spring Security 6 with Stateless JWT"
}
```

---

## 2. File & Image Upload (`/admin/upload`, `/public/upload`, `/public/files`)

### 2.1 Admin File / Image Upload
- **Endpoint:** `POST /api/v1/admin/upload`
- **Content-Type:** `multipart/form-data`
- **Form Fields:**
  - `file` (File, required — JPG, PNG, WebP, PDF, max 10MB)
  - `folder` (String, optional — e.g., `governance`, `principal`, `facilities`, `gallery`, `faculty`, `updates`, `documents`, `courses`)
- **Response JSON (`200 OK`):**
```json
{
  "fileName": "a3f1c8d2-90ab-4e11-8f2a-123456789abc.jpg",
  "originalName": "campus_classroom.jpg",
  "folder": "facilities",
  "fileUrl": "/api/v1/public/files/facilities/a3f1c8d2-90ab-4e11-8f2a-123456789abc.jpg",
  "size": 245812,
  "contentType": "image/jpeg"
}
```

### 2.2 Public Application Photo / Signature Upload
- **Endpoint:** `POST /api/v1/public/upload`
- **Content-Type:** `multipart/form-data`
- **Form Fields:** `file` (File), `folder` (default: `applications`)
- **Response JSON (`200 OK`):** Same format as `2.1`.

### 2.3 Serve Uploaded File
- **Endpoint:** `GET /api/v1/public/files/{folder}/{fileName}`
- **Response:** Binary file stream (`image/jpeg`, `image/png`, `application/pdf`, etc.)

---

## 3. Dashboard Overview (`/admin/dashboard/stats`)

### 3.1 Get Dashboard Metrics
- **Endpoint:** `GET /api/v1/admin/dashboard/stats`
- **Response JSON (`200 OK`):**
```json
{
  "totalApplications": 24,
  "pendingApplications": 10,
  "totalCourses": 3,
  "activeNotices": 6,
  "totalFaculty": 12,
  "totalInquiries": 8
}
```

---

## 4. Board of Governors, Managing Committee & Advisory Council (Sections 1, 2, 3)

### 4.1 Get Public Governance Members
- **Endpoint:** `GET /api/v1/public/governance?committeeType=board-of-governors`
- **Query Param `committeeType`:** `board-of-governors` | `managing-committee` | `advisory-council`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "committeeType": "board-of-governors",
    "fullName": "Prof. (Dr.) J. D. Agarwal",
    "roleBadge": "Founder Chairman & Chief Mentor",
    "subtitle": "Senior Financial Economist | Former Faculty: SRCC, IIT Delhi",
    "description": "Eminent Economist, Senior Professor of Finance, and author of over 18 academic books.",
    "photoUrl": "/api/v1/public/files/governance/jda.jpg",
    "displayOrder": 1,
    "lead": true,
    "active": true
  }
]
```

### 4.2 Admin CRUD (`/admin/governance`)
- **List All:** `GET /api/v1/admin/governance`
- **Create:** `POST /api/v1/admin/governance`
- **Update:** `PUT /api/v1/admin/governance/{id}`
- **Delete:** `DELETE /api/v1/admin/governance/{id}`
- **Request JSON (`POST` / `PUT`):**
```json
{
  "committeeType": "managing-committee",
  "fullName": "Prof. (Dr.) Manju Agarwal",
  "roleBadge": "Vice President & Dean of Academics",
  "subtitle": "Ph.D. Delhi School of Economics",
  "description": "Oversees multidisciplinary pedagogy and student mentorship committees.",
  "photoUrl": "/api/v1/public/files/governance/manju.jpg",
  "displayOrder": 2,
  "lead": false,
  "active": true
}
```

---

## 5. Principal's Desk (Section 4)

### 5.1 Get Public Principal's Desk
- **Endpoint:** `GET /api/v1/public/principal-desk`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "badgeText": "PRINCIPAL & PROFESSOR",
    "headline": "Principal's Desk",
    "photoUrl": "/api/v1/public/files/principal/desk.jpg",
    "quote": "Welcome to IIF College of Commerce and Management Studies (IIF CCMS), Greater Noida.",
    "bodyContent": "Affiliated to Chaudhary Charan Singh University, Meerut (accredited NAAC A++)...",
    "active": true,
    "updatedAt": "2026-12-03T01:15:00+05:30"
  }
]
```

### 5.2 Admin CRUD (`/admin/principal-desk`)
- **List:** `GET /api/v1/admin/principal-desk`
- **Create:** `POST /api/v1/admin/principal-desk`
- **Update:** `PUT /api/v1/admin/principal-desk/{id}`
- **Delete:** `DELETE /api/v1/admin/principal-desk/{id}`
- **Request JSON (`POST` / `PUT`):**
```json
{
  "badgeText": "PRINCIPAL & PROFESSOR",
  "headline": "Principal's Desk",
  "photoUrl": "/api/v1/public/files/principal/desk.jpg",
  "quote": "Welcome to IIFCCMS, Greater Noida. Our institution stands on academic integrity.",
  "bodyContent": "Under NEP 2020 guidelines, we emphasize interdisciplinary learning and research.",
  "active": true
}
```

---

## 6. Approvals & Affiliations + Public Disclosure (Sections 6 & 7)

### 6.1 Get Public Regulatory Documents
- **Endpoint:** `GET /api/v1/public/regulatory-docs?docType=APPROVAL_AFFILIATION`
- **Query Param `docType`:** `APPROVAL_AFFILIATION` | `PUBLIC_DISCLOSURE`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "docType": "APPROVAL_AFFILIATION",
    "title": "CCSU Meerut College Affiliation Letter (College Code: 472/454)",
    "category": "University Affiliation",
    "refCode": "CCSU/AFFIL/472-454",
    "issueDate": "2026-06-15",
    "fileUrl": "/api/v1/public/files/documents/ccsu_affiliation.pdf",
    "displayOrder": 1,
    "active": true
  }
]
```

### 6.2 Admin CRUD (`/admin/regulatory-docs`)
- **List:** `GET /api/v1/admin/regulatory-docs?docType=PUBLIC_DISCLOSURE` (`docType` optional)
- **Create:** `POST /api/v1/admin/regulatory-docs`
- **Update:** `PUT /api/v1/admin/regulatory-docs/{id}`
- **Delete:** `DELETE /api/v1/admin/regulatory-docs/{id}`
- **Request JSON (`POST` / `PUT`):**
```json
{
  "docType": "PUBLIC_DISCLOSURE",
  "title": "Building Safety & Structural Engineering Fitness Certificate",
  "category": "Mandatory Statutory Compliance",
  "refCode": "DOC-SAFE-03",
  "issueDate": "2026-06-18",
  "fileUrl": "/api/v1/public/files/documents/building_safety.pdf",
  "displayOrder": 3,
  "active": true
}
```

---

## 7. Social Initiatives (Section 8)

### 7.1 Get Public Social Initiatives
- **Endpoint:** `GET /api/v1/public/social-initiatives`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "title": "Knowledge Park III Green Campus & Tree Plantation Drive",
    "eventDate": "2026-08-15",
    "photoUrl": "/api/v1/public/files/social/plantation.jpg",
    "description": "Scholars and faculty planted over 350 saplings across the 6.47-acre campus.",
    "displayOrder": 1,
    "active": true
  }
]
```

### 7.2 Admin CRUD (`/admin/social-initiatives`)
- **List:** `GET /api/v1/admin/social-initiatives`
- **Create:** `POST /api/v1/admin/social-initiatives`
- **Update:** `PUT /api/v1/admin/social-initiatives/{id}`
- **Delete:** `DELETE /api/v1/admin/social-initiatives/{id}`
- **Request JSON (`POST` / `PUT`):**
```json
{
  "title": "Annual Community Blood Donation & Health Checkup Camp",
  "eventDate": "2026-04-07",
  "photoUrl": "/api/v1/public/files/social/blood_camp.jpg",
  "description": "Organized in association with Rotary Blood Bank collecting 210+ units.",
  "displayOrder": 2,
  "active": true
}
```

---

## 8. Courses Section (Section 9)

### 8.1 Get Public Courses
- **Endpoint:** `GET /api/v1/public/courses`
- **Single Course:** `GET /api/v1/public/courses/{code}` (e.g., `BBA`, `B.Com`, `B.A.`)
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "courseCode": "BBA",
    "title": "Bachelor of Business Administration (BBA)",
    "dept": "MANAGEMENT",
    "collegeCode": "472/454",
    "shortDescription": "Premier Management Education with Corporate Internship Tracks",
    "fullDescription": "3 Years Full Time Regular Program aligned with NEP 2020.",
    "durationYears": 3,
    "totalSemesters": 6,
    "eligibilityCriteria": "50% for General (45% for SC/ST/OBC) in 12th Class.",
    "seatIntake": 60,
    "annualTuitionFee": 80000.00,
    "perSemesterFee": 40000.00,
    "tourFee": 50000.00,
    "tourNote": "BBA++ (With Domestic Tour): 1st Year & 3rd Year Additional Fee ₹ 50,000/-",
    "otherCharges": 4500.00,
    "tagline": "Premier Management Education",
    "postcardImageUrl": "/api/v1/public/files/courses/bba_postcard.jpg",
    "syllabusPdfUrl": "/api/v1/public/files/courses/bba_syllabus.pdf",
    "admissionsOpen": true,
    "displayOrder": 1
  }
]
```

### 8.2 Admin CRUD (`/admin/courses`)
- **List:** `GET /api/v1/admin/courses`
- **Create:** `POST /api/v1/admin/courses`
- **Update:** `PUT /api/v1/admin/courses/{id}`
- **Toggle Admissions:** `PATCH /api/v1/admin/courses/{id}/toggle-admissions`
- **Delete:** `DELETE /api/v1/admin/courses/{id}`
- **Request JSON (`POST` / `PUT`):** Same structure as `8.1`.

---

## 9. Fees & Scholarships (Section 10)

### 9.1 Scholarship Schemes
- **Public List:** `GET /api/v1/public/scholarships`
- **Admin CRUD:** `GET/POST /api/v1/admin/scholarships`, `PUT/DELETE /api/v1/admin/scholarships/{id}`
- **Request / Response JSON:**
```json
{
  "id": 1,
  "schemeName": "Topper / Distinction Concession (25% Waiver)",
  "category": "Topper / Distinction",
  "percentage": 25.00,
  "maxBenefit": 50000.00,
  "eligibility": "Aggregate 80.0% and above in Class 12 CBSE / ICSE / State Board.",
  "requiredDocs": "Class 12th Marksheet, Domicile Certificate",
  "description": "25% tuition fee waiver applicable in the academic year.",
  "displayOrder": 1,
  "active": true
}
```

### 9.2 Institutional Fee Particulars
- **Public List:** `GET /api/v1/public/fee-particulars`
- **Admin CRUD:** `GET/POST /api/v1/admin/fee-particulars`, `PUT/DELETE /api/v1/admin/fee-particulars/{id}`
- **Request / Response JSON:**
```json
{
  "id": 1,
  "itemNo": 2,
  "particularName": "Admission Fee",
  "amount": 5000.00,
  "categoryLabel": "Non-Refundable",
  "displayOrder": 2,
  "active": true
}
```

---

## 10. Smart Classrooms, Central Library & Archives, Computer Centre (Sections 11, 12, 13)

### 10.1 Get Public Facilities
- **Endpoint:** `GET /api/v1/public/facilities?sectionType=CLASSROOM`
- **Query Param `sectionType`:** `CLASSROOM` | `LIBRARY` | `COMPUTER_CENTRE`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "sectionType": "LIBRARY",
    "title": "Books in Finance & Accounting",
    "badge": "KNOWLEDGE RESOURCE CENTER",
    "description": "Housed in over 15,000 sq feet space with 55,000+ books and 1,000+ journals.",
    "statValue": "55,000+",
    "statLabel": "Books in Finance & Accounting",
    "photoUrl": "/api/v1/public/files/facilities/library1.jpg",
    "displayOrder": 1,
    "active": true
  }
]
```

### 10.2 Admin CRUD (`/admin/facilities`)
- **List:** `GET /api/v1/admin/facilities?sectionType=CLASSROOM` (`sectionType` optional)
- **Create:** `POST /api/v1/admin/facilities`
- **Update:** `PUT /api/v1/admin/facilities/{id}`
- **Delete:** `DELETE /api/v1/admin/facilities/{id}`
- **Request JSON (`POST` / `PUT`):**
```json
{
  "sectionType": "COMPUTER_CENTRE",
  "title": "IBM Servers & Pentium Workstations",
  "badge": "HIGH PERFORMANCE COMPUTING",
  "description": "Dedicated computing lab with 20 nodes and 24-hour leased line connectivity.",
  "statValue": "20 Nodes",
  "statLabel": "24-Hour Leased Line",
  "photoUrl": "/api/v1/public/files/facilities/computer_lab.jpg",
  "displayOrder": 1,
  "active": true
}
```

---

## 11. Infrastructure & Campus Life Photo Gallery (Sections 4 & 14)

> **Single source of truth:** the `media_gallery` table powers **both** the
> landing-page **Campus Highlights** matrix and the **Photo Gallery**. There is
> no separate highlights API — a photo uploaded against a category appears in
> both public sections automatically.

Shared categories: `Students Activity`, `Seminars`, `Infrastructure`, `Library`,
`Foreign Dignitary`, `Official Dignitary`, `MoU Signing` (custom categories
already present in the database are also returned).

### 11.1 Get Public Gallery
- **Endpoint:** `GET /api/v1/public/gallery?category=Seminars` (`category` optional)
- Only active photos are returned, ordered by `displayOrder` then newest first.
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "title": "IIFCCMS Main Academic Block",
    "category": "Infrastructure",
    "badge": "Infrastructure",
    "imageUrl": "/api/v1/public/files/gallery/main_building.jpg",
    "caption": "6.47-Acre Lush Green Campus at Knowledge Park III, Greater Noida",
    "displayOrder": 0,
    "active": true,
    "createdAt": "2026-12-06T00:00:00Z"
  }
]
```

### 11.2 Get Public Gallery Categories
- **Endpoint:** `GET /api/v1/public/gallery/categories`
- **Response JSON (`200 OK`):**
```json
["Students Activity", "Seminars", "Infrastructure", "Library", "Foreign Dignitary", "Official Dignitary", "MoU Signing"]
```

### 11.3 Admin CRUD (`/admin/gallery`)
- **List:** `GET /api/v1/admin/gallery` (optional `?category=`; includes inactive photos)
- **Categories:** `GET /api/v1/admin/gallery/categories`
- **Create:** `POST /api/v1/admin/gallery`
- **Update:** `PUT /api/v1/admin/gallery/{id}`
- **Delete:** `DELETE /api/v1/admin/gallery/{id}`
- **Create/Update body:** `{ "title", "category", "badge", "imageUrl", "caption", "displayOrder", "active" }`

---

## 12. Faculty Directory (Section 15)

### 12.1 Get Public Faculty
- **Endpoint:** `GET /api/v1/public/faculty` (optional `?departmentId=1`)
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "fullName": "Prof. (Dr.) Manju Agarwal",
    "designation": "Professor & Dean of Academics",
    "qualifications": "Ph.D. (DSE), ITP (London Business School)",
    "experience": "25+ Years",
    "specialization": "Monetary Economics & International Banking",
    "phone": "+91-9999321586",
    "email": "manju@iifccms.edu.in",
    "bio": "Distinguished scholar and former faculty member with 25+ years of research.",
    "photoUrl": "/api/v1/public/files/faculty/manju.jpg",
    "displayPriority": 1,
    "active": true
  }
]
```

### 12.2 Admin CRUD (`/admin/faculty`)
- **List:** `GET /api/v1/admin/faculty`
- **Create:** `POST /api/v1/admin/faculty?departmentId=1`
- **Update:** `PUT /api/v1/admin/faculty/{id}?departmentId=1`
- **Delete:** `DELETE /api/v1/admin/faculty/{id}`

---

## 13. International Conference Proceedings, Student Activities & Media Presence (Sections 16, 17, 18)

### 13.1 Get Public Campus Updates
- **Endpoint:** `GET /api/v1/public/campus-updates?updateType=CONFERENCE`
- **Query Param `updateType`:** `CONFERENCE` | `STUDENT_ACTIVITY` | `MEDIA_COVERAGE`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "updateType": "CONFERENCE",
    "title": "International Research Conference on Financial Sector Reforms",
    "category": "ACADEMIC SUMMITS",
    "subtitle": "250+ delegates from 18 countries",
    "description": "Presentation of 86 peer-reviewed technical research papers in financial engineering.",
    "eventDate": "2026-03-15",
    "photoUrl": "/api/v1/public/files/updates/conference.jpg",
    "highlightsJson": "[\"86 peer-reviewed papers\", \"Special issue in Finance India\"]",
    "displayOrder": 1,
    "active": true
  }
]
```

### 13.2 Admin CRUD (`/admin/campus-updates`)
- **List:** `GET /api/v1/admin/campus-updates?updateType=STUDENT_ACTIVITY` (`updateType` optional)
- **Create:** `POST /api/v1/admin/campus-updates`
- **Update:** `PUT /api/v1/admin/campus-updates/{id}`
- **Delete:** `DELETE /api/v1/admin/campus-updates/{id}`
- **Request JSON (`POST` / `PUT`):**
```json
{
  "updateType": "MEDIA_COVERAGE",
  "title": "Economic Times & Financial Express Coverage",
  "category": "PRESS & BROADCAST",
  "subtitle": "Faculty op-ed columns on fiscal governance",
  "description": "National broadcast briefings and press interviews on trade and markets.",
  "eventDate": "2026-02-10",
  "photoUrl": "/api/v1/public/files/updates/media1.jpg",
  "displayOrder": 1,
  "active": true
}
```

---

## 14. News & Notifications / Notices (Section 19)

The public notice board supports **exactly three categories**:

| Category | Purpose |
| --- | --- |
| `Notice` | General circulars, examination notices, admissions and administrative announcements |
| `Press Release` | Institutional press releases and media statements |
| `Government Schemes` | Government / university scholarship and welfare schemes |

### 14.1 Public Notice Categories
- **Endpoint:** `GET /api/v1/public/notice-categories`
- **Response JSON (`200 OK`):**
```json
[
  { "id": 1, "name": "Notice" },
  { "id": 2, "name": "Press Release" },
  { "id": 3, "name": "Government Schemes" }
]
```

### 14.2 Public Notices
- **All Active:** `GET /api/v1/public/notices`
- **Filter by Category:** `GET /api/v1/public/notices?category=Notice`
  - Allowed values: `Notice` | `Press Release` | `Government Schemes`
- **Pinned Only:** `GET /api/v1/public/notices/pinned`
- **By Slug:** `GET /api/v1/public/notices/{slug}`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "category": { "id": 1, "name": "Notice" },
    "title": "B.Com & BBA Odd Semester Examination Schedule 2026",
    "slug": "bcom-bba-odd-semester-examination-schedule-2026-1796320000000",
    "content": "CCSU Meerut odd semester examinations commence from December 2026.",
    "attachmentUrl": "/api/v1/public/files/documents/exam_schedule.pdf",
    "pinned": true,
    "active": true,
    "publishDate": "2026-11-25",
    "expiryDate": null,
    "createdAt": "2026-12-04T10:15:00Z"
  }
]
```

### 14.3 Admin Notice Categories
- **Endpoint:** `GET /api/v1/admin/notice-categories`
- **Response JSON (`200 OK`):** Same three-category array as `14.1`.

### 14.4 Admin CRUD (`/admin/notices`)
- **List All:** `GET /api/v1/admin/notices`
- **List by Category:** `GET /api/v1/admin/notices?category=Press%20Release`
- **Create:** `POST /api/v1/admin/notices?category=Notice`
- **Update:** `PUT /api/v1/admin/notices/{id}?category=Government%20Schemes`
- **Delete:** `DELETE /api/v1/admin/notices/{id}`
- The category may also be sent as `categoryId` (e.g. `?categoryId=2`) for older clients.
- **Request JSON (`POST` / `PUT`):**
```json
{
  "title": "B.Com & BBA Odd Semester Examination Schedule 2026",
  "content": "CCSU Meerut odd semester examinations commence from December 2026.",
  "publishDate": "2026-11-25",
  "expiryDate": null,
  "attachmentUrl": "/api/v1/public/files/documents/exam_schedule.pdf",
  "pinned": true,
  "active": true
}
```
- **Response JSON (`201 Created` / `200 OK`):** Same shape as the public notice object in `14.2`, including the resolved `category` object.

---

## 15. CCS University Weblinks (Section 20)

### 15.1 Public Weblinks
- **Endpoint:** `GET /api/v1/public/weblinks`
- **Response JSON (`200 OK`):**
```json
[
  {
    "id": 1,
    "title": "CCSU Exam Form Portal",
    "url": "https://ccsuniversityweb.in/ExamForm/ExamFormLinks.aspx",
    "badge": "Examinations",
    "description": "Direct portal for semester examination form submission.",
    "displayOrder": 3,
    "active": true
  }
]
```

### 15.2 Admin CRUD (`/admin/weblinks`)
- **List:** `GET /api/v1/admin/weblinks`
- **Create:** `POST /api/v1/admin/weblinks`
- **Update:** `PUT /api/v1/admin/weblinks/{id}`
- **Delete:** `DELETE /api/v1/admin/weblinks/{id}`

---

## 16. Online Admission Application Form (Section 21)

### 16.1 Public Form Submission
- **Endpoint:** `POST /api/v1/public/admissions/apply` (optional `?courseId=1`)
- **Request JSON:**
```json
{
  "academicSession": "2026 – 2027",
  "programme": "BBA",
  "writtenExam": "DIRECT",
  "examRollNo": "",
  "examScore": "",
  "photoUrl": "/api/v1/public/files/applications/candidate_photo.jpg",
  "candidateTitle": "Mr.",
  "fullName": "Aarav Sharma",
  "fatherName": "Rajesh Sharma",
  "fatherDesignation": "Senior Manager",
  "fatherAddress": "Sector 62, Noida",
  "motherName": "Sunita Sharma",
  "motherProfession": "Teacher",
  "nationality": "Indian",
  "maritalStatus": "Unmarried",
  "gender": "Male",
  "dateOfBirth": "2008-05-14",
  "age": "18",
  "category": "GEN",
  "email": "aarav.sharma@example.com",
  "phoneNumber": "9876543210",
  "alternatePhone": "9876543211",
  "parentName": "Rajesh Sharma",
  "parentPhone": "9876543211",
  "mailingAddress": "B-42, Sector 62, Noida",
  "permanentAddress": "B-42, Sector 62, Noida",
  "city": "Noida",
  "state": "Uttar Pradesh",
  "pincode": "201301",
  "tenthPercentage": 88.50,
  "twelfthBoard": "CBSE",
  "twelfthPercentage": 84.00,
  "twelfthStream": "Commerce",
  "examinationsJson": "[{\"exam\":\"10th\",\"board\":\"CBSE\",\"year\":\"2024\",\"division\":\"First\",\"percentage\":\"88.5\"},{\"exam\":\"12th\",\"board\":\"CBSE\",\"year\":\"2026\",\"division\":\"First\",\"percentage\":\"84.0\"}]",
  "hasOccupation": false,
  "occupationsJson": "[]",
  "paymentMode": "ONLINE",
  "paymentDate": "2026-12-03",
  "bankName": "State Bank of India",
  "branchName": "Greater Noida",
  "txnRefNumber": "TXN99887766",
  "amountPaid": "1000",
  "aadharNumber": "123456789012",
  "isSponsored": false,
  "weightageJson": "[]",
  "extracurricular": "Debate Club, Cricket",
  "awards": "School Topper 2026",
  "statementOfPurpose": "Aspiring to build a career in corporate finance and management.",
  "ref1Name": "Dr. A. K. Verma",
  "ref1Designation": "Principal",
  "ref1Org": "DPS Noida",
  "ref1Contact": "9811001122",
  "declarationAccepted": true,
  "signatureUrl": "/api/v1/public/files/applications/candidate_sig.png",
  "declarationDate": "2026-12-03"
}
```
- **Response JSON (`201 Created`):**
```json
{
  "id": 1,
  "applicationId": "IIFCCMS-2026-4821",
  "programme": "BBA",
  "fullName": "Aarav Sharma",
  "twelfthPercentage": 84.00,
  "scholarshipApplied": "Topper / Distinction Concession (25% Waiver)",
  "scholarshipPercentage": 25.00,
  "status": "SUBMITTED",
  "submittedAt": "2026-12-03T01:30:00+05:30"
}
```

### 16.2 Public Application Status Lookup
- **Endpoint:** `GET /api/v1/public/admissions/status/{appId}` (e.g., `IIFCCMS-2026-4821`)

### 16.3 Admin Admissions CRM
- **List (Paginated + Filters):** `GET /api/v1/admin/admissions?status=SUBMITTED&courseId=1&search=Aarav&page=0&size=20`
- **Get Single Dossier:** `GET /api/v1/admin/admissions/{id}`
- **Update Status & Counselor Notes:** `PATCH /api/v1/admin/admissions/{id}/status`
```json
{
  "status": "VERIFIED",
  "counselorNotes": "12th marksheet verified. Eligible for 25% merit concession."
}
```
- **Delete Application:** `DELETE /api/v1/admin/admissions/{id}`

---

## 17. Hero Slides, Testimonials, Inquiries & Site Configurations

### 17.1 Hero Slides
- **Public:** `GET /api/v1/public/hero-slides`
- **Admin:** `GET/POST /api/v1/admin/hero-slides`, `PUT/DELETE /api/v1/admin/hero-slides/{id}`
- **Payload:**
```json
{
  "tag": "CAMPUS OVERVIEW",
  "caption": "IIFCCMS • Greater Noida (College Code: 472/454)",
  "bgImageUrl": "/api/v1/public/files/gallery/hero1.jpg",
  "displayOrder": 1,
  "active": true
}
```

### 17.2 Testimonials
- **Public:** `GET /api/v1/public/testimonials`
- **Admin:** `GET/POST /api/v1/admin/testimonials`, `PUT/DELETE /api/v1/admin/testimonials/{id}`
- **Payload:**
```json
{
  "studentName": "Priya Verma",
  "roleOrCategory": "Student",
  "program": "BBA (Batch 2023-26)",
  "companyOrDesignation": "Management Trainee, HDFC Bank",
  "quoteText": "IIFCCMS faculty mentorship and corporate exposure shaped my career.",
  "photoUrl": "/api/v1/public/files/testimonials/priya.jpg",
  "displayOrder": 1,
  "active": true
}
```

### 17.3 Inquiries
- **Public Submit:** `POST /api/v1/public/inquiries`
- **Admin List:** `GET /api/v1/admin/inquiries?status=NEW&page=0&size=20`
- **Admin Status Update:** `PATCH /api/v1/admin/inquiries/{id}/status` (`{ "status": "CONTACTED" }`)

### 17.4 Site Configurations & Ticker
- **Public:** `GET /api/v1/public/configurations`
- **Admin:** `GET/POST /api/v1/admin/configurations`
- **Request JSON (`POST`):**
```json
{
  "configKey": "announcementTicker",
  "configValue": "Admissions Open 2026-27 for BBA, B.Com & B.A. • Merit Scholarships up to 25%",
  "description": "Top running marquee alert"
}
```
