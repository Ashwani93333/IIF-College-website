// Static presentation defaults and rich fallback content for the course pages.
//
// Everything that can be edited from the admin panel is stored in the backend
// and overrides these defaults at runtime. The defaults below keep the original
// IIFCCMS editorial content (features, career pathways, sample curriculum) for
// the seeded programs and are also used when the backend is unavailable.

export const COURSE_VISUALS = {
  "BBA": {
    key: "bba",
    iconKey: "management",
    photoKey: "bba",
    accent: "#062a36",
    tagBg: "#e0f2fe",
    tagColor: "#0369a1",
    departmentLabel: "MANAGEMENT",
    contentBadge: "BUSINESS ADMINISTRATION & LEADERSHIP",
    tabLabel: "Bachelor of Business Administration",
    shortName: "BBA",
    displayCode: "B.B.A.",
    approvalBadge: "AICTE Approved Program",
    acClassroom: "100% AC Classrooms"
  },
  "B.Com": {
    key: "bcom",
    iconKey: "commerce",
    photoKey: "bcom",
    accent: "#0d5c75",
    tagBg: "#fef3c7",
    tagColor: "#92400e",
    departmentLabel: "COMMERCE",
    contentBadge: "COMMERCE & FINANCIAL STUDIES",
    tabLabel: "Bachelor of Commerce",
    shortName: "B.Com",
    displayCode: "B.Com.",
    approvalBadge: "CCSU Affiliated Program",
    acClassroom: "100% AC Classrooms"
  },
  "B.A.": {
    key: "ba",
    iconKey: "humanities",
    photoKey: "ba",
    accent: "#7e22ce",
    tagBg: "#f3e8ff",
    tagColor: "#7e22ce",
    departmentLabel: "HUMANITIES",
    contentBadge: "HUMANITIES & LIBERAL ARTS",
    tabLabel: "Bachelor of Arts",
    shortName: "B.A.",
    displayCode: "B.A.",
    approvalBadge: "CCSU Affiliated Program",
    acClassroom: "100% AC Classrooms"
  }
};

export const DEFAULT_UNIVERSITY = "Chaudhary Charan Singh University, Meerut (CCSU)";

export const COURSE_DEFAULTS = {
  "BBA": {
    description:
      "An intensive, industry-centric undergraduate degree designed to develop managerial acumen, strategic decision-making, and entrepreneurial leadership. Equipped with modern case studies, financial analysis, marketing simulations, and guest sessions by corporate veterans.",
    features: [
      "B.B.A. provides intensive foundation in Business Administration & Commerce",
      "The syllabus is taught in Semester Mode",
      "Internship in Industry / Summer Training",
      "Visits to Banks / Industry / Chambers",
      "Focus on Total Personality Development",
      "Opportunity to participate in Industry seminars / TV",
      "Games / Extra curricular activities & debates",
      "As per New Education Policy (NEP)",
      "Major Courses of 6 Credits",
      "Minor Electives of 4 / 5 / 6 Credits",
      "Vocational Courses of 3 Credits",
      "Co-curricular Courses of 2 Credits",
      "Major Industrial Training / Survey / Project of 3 / 6 Credits"
    ],
    whyPoints: [
      "Mentored by faculty from SRCC, FMS, IIT Delhi & Columbia University.",
      "Direct access to IIF Central Library with 55,000+ volumes & global journals.",
      "Guaranteed Government University Degree from NAAC A++ CCS University.",
      "Dedicated Corporate Training, Resume Building & Campus Placement drives.",
      "Regular Personality Development & Civil Services mentorship cells."
    ],
    careerScope: [
      {
        title: "For Further Studies",
        items: ["MBA / PGDM from Premier IIMs & Ivy Institutes", "IAS / IES / IPS (Civil Services)", "CA / CS / CMA / CFA"]
      },
      {
        title: "Employment in Industry or Government",
        items: [
          "Accountants, Managers, Marketing Executives",
          "Engage in Family Business Leadership",
          "Develop as Entrepreneurs & Startup Founders",
          "Roles in Banks, Financial Institutions and Government"
        ]
      }
    ],
    semesters: [
      {
        sem: 1,
        subjects: [
          { code: "BBA - N 101", name: "Business Organisation", type: "Theory", credits: 6 },
          { code: "BBA - N 102", name: "Business Mathematics", type: "Theory", credits: 6 },
          { code: "BBA - N 103", name: "Principles of Economics", type: "Theory", credits: 6 },
          { code: "BBA - N 104", name: "Book Keeping and Basic Accounting", type: "Theory", credits: 6 },
          { code: "BBA - N 105", name: "Business Laws", type: "Theory", credits: 6 },
          { code: "BBA - N 106", name: "Fundamentals of Management", type: "Theory", credits: 6 },
          { code: "BBA - N 107", name: "Business Ethics", type: "Theory", credits: 2 }
        ]
      },
      {
        sem: 2,
        subjects: [
          { code: "BBA - N 201", name: "Business Environment", type: "Theory", credits: 6 },
          { code: "BBA - N 202", name: "Business Communication", type: "Theory", credits: 6 },
          { code: "BBA - N 203", name: "Indian Economy", type: "Theory", credits: 6 },
          { code: "BBA - N 204", name: "Principles of Accounting", type: "Theory", credits: 6 },
          { code: "BBA - N 205", name: "Organisation Behaviour", type: "Theory", credits: 6 },
          { code: "BBA - N 206", name: "Business Statistics", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 3,
        subjects: [
          { code: "BBA - N 301", name: "Advertising Management", type: "Theory", credits: 6 },
          { code: "BBA - N 302", name: "Indian Banking System", type: "Theory", credits: 6 },
          { code: "BBA - N 303", name: "Human Resource Management", type: "Theory", credits: 6 },
          { code: "BBA - N 304", name: "Marketing Management", type: "Theory", credits: 6 },
          { code: "BBA - N 305", name: "Company Accounts", type: "Theory", credits: 6 },
          { code: "BBA - N 306", name: "Company Law", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 4,
        subjects: [
          { code: "BBA - N 401", name: "Consumer Behaviour", type: "Theory", credits: 6 },
          { code: "BBA - N 402", name: "Financial Management", type: "Theory", credits: 6 },
          { code: "BBA - N 403", name: "Production Management", type: "Theory", credits: 6 },
          { code: "BBA - N 404", name: "Sales Management", type: "Theory", credits: 6 },
          { code: "BBA - N 405", name: "Research Methodology", type: "Theory", credits: 6 },
          { code: "BBA - N 406", name: "Operation Research", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 5,
        subjects: [
          { code: "BBA N 501", name: "Managerial Economics", type: "Theory", credits: 6 },
          { code: "BBA N 502", name: "Entrepreneurship & Small Business Management", type: "Theory", credits: 6 },
          { code: "BBA N 503", name: "Income Tax", type: "Theory", credits: 6 },
          { code: "BBA N 504", name: "Cost and Management Accounting", type: "Theory", credits: 6 },
          { code: "BBA N 505", name: "Industrial Law", type: "Theory", credits: 6 },
          { code: "BBA N 506", name: "Computer Fundamental", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 6,
        subjects: [
          { code: "BBA N 601", name: "International Trade", type: "Theory", credits: 6 },
          { code: "BBA N 602", name: "Strategic Information System", type: "Theory", credits: 6 },
          { code: "BBA N 603", name: "Vat & Service Tax/GST", type: "Theory", credits: 6 },
          { code: "BBA N 604", name: "Management Information System", type: "Theory", credits: 6 },
          { code: "BBA N 605", name: "Auditing", type: "Theory", credits: 6 },
          { code: "BBA N 606", name: "Fundamental of E-Commerce", type: "Theory", credits: 6 }
        ]
      }
    ]
  },
  "B.Com": {
    description:
      "The B.Com curriculum blends core accounting principles, GST and corporate taxation laws, auditing standards, and modern banking methodologies. Designed for students aspiring for CA, CS, Banking, and Corporate Financial Secretariat careers.",
    features: [
      "B.Com. is in-depth pure specialization in Commerce",
      "The syllabus is taught in Semester Mode",
      "Internship in Industry / Summer Training",
      "Visits to Banks / Industry / Chambers",
      "Focus on Total Personality Development",
      "Opportunity to participate in Industry seminars / TV",
      "Games / Extra curricular activities & debates",
      "As per New Education Policy (NEP)",
      "Major Courses of 6 Credits",
      "Minor Electives of 4 / 5 / 6 Credits",
      "Vocational Courses of 3 Credits",
      "Co-curricular Courses of 2 Credits",
      "Major Industrial Training / Survey / Project of 3 / 6 Credits"
    ],
    whyPoints: [
      "CA / CS foundation integrated mentorship by practicing Chartered Accountants.",
      "Specialized hands-on corporate taxation & GST training laboratory.",
      "Direct access to IIF Central Library with 55,000+ volumes & financial databases.",
      "Internship opportunities with premier accounting & consulting firms.",
      "Seminars on stock markets, financial modeling, and corporate valuation."
    ],
    careerScope: [
      {
        title: "For Further Studies",
        items: ["M.Com from Ivy Institutes", "IAS / IES / IPS (Civil Services)", "Chartered Accountancy (CA) / CS / CMA"]
      },
      {
        title: "Employment in Industry or Government",
        items: [
          "Accountants, Managers, Marketing Executives",
          "Engage in Family Business",
          "Develop as Entrepreneurs",
          "Positions in Banks, Financial Institutions and Government"
        ]
      }
    ],
    semesters: [
      {
        sem: 1,
        subjects: [
          { code: "C010101T", name: "Business Organisation", type: "Theory", credits: 6 },
          { code: "C010102T", name: "Business Statistics", type: "Theory", credits: 6 },
          { code: "C010103T", name: "Business Communication", type: "Theory", credits: 6 },
          { code: "C010104T", name: "Introduction to Computer Application", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 2,
        subjects: [
          { code: "C010201T", name: "Business Management", type: "Theory", credits: 6 },
          { code: "C010202T", name: "Financial Accounting", type: "Theory", credits: 4 },
          { code: "C010203T", name: "Computerised Accounting", type: "Practical", credits: 2 },
          { code: "C010204T", name: "Essentials of E-Commerce", type: "Theory", credits: 6 },
          { code: "C010205T", name: "Business Economics", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 3,
        subjects: [
          { code: "C010301T", name: "Company Law", type: "Theory", credits: 6 },
          { code: "C010302T", name: "Cost Accounting", type: "Theory", credits: 6 },
          { code: "C010303T", name: "Business Regulatory Framework", type: "Theory", credits: 6 },
          { code: "C010304T", name: "Inventory Management", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 4,
        subjects: [
          { code: "C010401T", name: "Income Tax Law and Accounts", type: "Theory", credits: 6 },
          { code: "C010402T", name: "Fundamentals of Marketing", type: "Theory", credits: 4 },
          { code: "C010403T", name: "Digital Marketing", type: "Practical", credits: 2 },
          { code: "C010404T", name: "Fundamentals of Entrepreneurship", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 5,
        subjects: [
          { code: "C010501T", name: "Corporate Accounting", type: "Theory", credits: 6 },
          { code: "C010502T", name: "Goods and Services Tax", type: "Theory", credits: 4 },
          { code: "C010503T", name: "Business Finance", type: "Theory", credits: 2 },
          { code: "C010504T", name: "Principles and Practices of Insurance", type: "Theory", credits: 6 },
          { code: "C010505T", name: "Monetary Theory and Banking in India", type: "Theory", credits: 6 }
        ]
      },
      {
        sem: 6,
        subjects: [
          { code: "C010601T", name: "Corporate Accounting", type: "Theory", credits: 6 },
          { code: "C010602T", name: "Goods and Services Tax", type: "Theory", credits: 4 },
          { code: "C010603T", name: "Business Finance", type: "Theory", credits: 2 },
          { code: "C010604T", name: "Principles and Practices of Insurance", type: "Theory", credits: 6 },
          { code: "C010605T", name: "Monetary Theory and Banking in India", type: "Theory", credits: 6 }
        ]
      }
    ]
  },
  "B.A.": {
    description:
      "B.A. at IIFCCMS provides versatile choices in Economics, Political Science, English Literature, and History under CCSU guidelines, fostering critical analysis, civil services preparation, and intellectual breadth.",
    disciplines:
      "Economics, English, Computer Science, Statistics, Political Science, History, Psychology",
    features: [
      "Students can select any three subjects from seven disciplines given above",
      "The Syllabus is taught in semester mode",
      "Internship in Industry / Summer Training",
      "Visits to Banks / Industry / Chambers",
      "Focus on Total Personality Development",
      "Opportunity to participate in Industry seminars / TV",
      "Games / Extra curricular activities & debates"
    ],
    whyPoints: [
      "Dedicated Civil Services (UPSC / State PSC) foundation mentorship cell.",
      "Interactive seminars on public policy, international relations, and economic history.",
      "Focus on creative writing, debate, analytical thinking, and presentation skills.",
      "Renowned faculty mentors from Delhi University and central research institutes.",
      "Comprehensive library access with research archives and competitive exam resources."
    ],
    careerScope: [
      {
        title: "For Further Studies",
        items: ["MA from Ivy Institutes & Central Universities", "IAS / IES / IPS (Civil Services)", "Law (LL.B.) & Public Policy Research"]
      },
      {
        title: "Employment in Industry or Government",
        items: [
          "Accountants, Managers, Marketing Executives",
          "Engage in Family Business",
          "Develop as Entrepreneurs",
          "Joins in Banks, Financial Institutions and Government"
        ]
      }
    ],
    semesters: []
  }
};

export function getCourseVisual(code) {
  return (
    COURSE_VISUALS[code] || {
      key: String(code || "course").replace(/[^a-zA-Z0-9]/g, "").toLowerCase() || "course",
      iconKey: "humanities",
      photoKey: "",
      accent: "#0d5c75",
      tagBg: "#e0f2fe",
      tagColor: "#0369a1",
      departmentLabel: "",
      contentBadge: "UNDERGRADUATE PROGRAM",
      tabLabel: code,
      shortName: code,
      displayCode: code,
      approvalBadge: "CCSU Affiliated Program",
      acClassroom: "100% AC Classrooms"
    }
  );
}

export function getCourseDefaults(code) {
  return COURSE_DEFAULTS[code] || {};
}
