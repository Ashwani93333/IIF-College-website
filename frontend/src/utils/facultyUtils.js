import {
  facChairman,
  facManjuAgarwal,
  facRkAgarwal,
  facDeepakBansal,
  facPadmaMishra,
  facUmangGupta,
  facGouthamSandilya
} from '../assets/assetImages';

// Local portraits for the seeded faculty profiles. When an admin uploads a new
// photo the database URL takes precedence.
const FACULTY_PHOTOS_BY_NAME = {
  'dr. j. d. agarwal': facChairman,
  'prof. (dr.) saurabh agarwal': facChairman,
  'prof. (dr.) manju agarwal': facManjuAgarwal,
  'prof. r.k. agarwal': facRkAgarwal,
  'prof. r. k. agarwal': facRkAgarwal,
  'prof. deepak bansal': facDeepakBansal,
  'mr. padma kanta mishra': facPadmaMishra,
  'dr. umang gupta': facUmangGupta,
  'mr. goutham sandilya avadanam': facGouthamSandilya,
  'mr. goutham sandilya': facGouthamSandilya
};

export function resolveFacultyPhoto(name, photoUrl) {
  if (photoUrl) return photoUrl;
  const key = String(name || '').trim().toLowerCase();
  return FACULTY_PHOTOS_BY_NAME[key] || facChairman;
}

export function facultyName(faculty) {
  return faculty?.fullName || faculty?.name || 'Faculty Member';
}

export function facultyDepartment(faculty) {
  return (
    faculty?.department?.name ||
    faculty?.department ||
    'Department of Management Studies'
  );
}

// Fallback used only when the database has no faculty records yet.
export const DEFAULT_FACULTY = [
  {
    id: 'j-d-agarwal',
    name: 'Dr. J. D. Agarwal',
    designation: 'Founder Chairman & Chief Mentor',
    department: 'Department of Management Studies',
    departmentTag: 'Executive Academic Council',
    qualifications: 'Ph.D. Economics • Eminent Economist',
    specialization: 'Economics, Public Policy & Institutional Leadership',
    experience: '40+ Years',
    bio: 'Founder Chairman and Chief Mentor of IIF, an eminent economist with decades of academic and institutional leadership.',
    photoUrl: facChairman
  },
  {
    id: 'saurabh-agarwal',
    name: 'Prof. (Dr.) Saurabh Agarwal',
    designation: 'Principal & Professor of Management',
    department: 'Department of Management Studies',
    departmentTag: "Principal's Desk",
    qualifications: 'Ph.D. (FMS, University of Delhi), M.Phil. (Delhi School of Economics), UGC (NET), AMT (AIMA), M.Com. (Delhi School of Economics), B.Com Honours (SRCC, University of Delhi)',
    specialization: 'Accounting, Financial Engineering & Strategic Corporate Management',
    experience: '20+ Years',
    bio: 'Principal and Professor of Management at IIFCCMS. Alumnus of SRCC, Delhi School of Economics, and FMS Delhi University with over two decades of distinguished academic governance, research publications, and corporate leadership.',
    photoUrl: facChairman
  },
  {
    id: 'manju-agarwal',
    name: 'Prof. (Dr.) Manju Agarwal',
    designation: 'Professor of Economics & Senior Academic Mentor',
    department: 'Department of Commerce',
    departmentTag: 'Economics & Commerce',
    qualifications: 'Ph.D. (Delhi School of Economics), MA Eco. (DSE), BA Eco. (DU), ITP (London Business School, UK)',
    specialization: 'International Economics, Development Economics & Public Policy',
    experience: '25+ Years',
    bio: 'Distinguished economist and senior mentor with academic credentials from Delhi School of Economics and London Business School. Specializes in macroeconomic policy, international finance, and public economics.',
    photoUrl: facManjuAgarwal
  },
  {
    id: 'rk-agarwal',
    name: 'Prof. R.K. Agarwal',
    designation: 'Professor of Accounting & Corporate Taxation',
    department: 'Department of Commerce',
    departmentTag: 'Department of Commerce',
    qualifications: 'M.Com. (Delhi University), CA (ICAI), Fellow Chartered Accountant (FCA), Fellow Company Secretary (FCS)',
    specialization: 'Corporate Financial Reporting, Direct Taxes & Statutory Auditing',
    experience: '25+ Years',
    bio: 'Senior academician and Fellow Member of ICAI (FCA) & ICSI (FCS) with extensive expertise in corporate financial reporting, statutory audits, direct taxation, and corporate governance.',
    photoUrl: facRkAgarwal
  },
  {
    id: 'deepak-bansal',
    name: 'Prof. Deepak Bansal',
    designation: 'Assistant Professor of Information Technology & Analytics',
    department: 'Department of Commerce',
    departmentTag: 'IT & Business Analytics',
    qualifications: 'M.Sc. Computer Science (MDU), M.Com. (HPU), ADSM (NIIT), B.Com (Hons.) (Delhi University)',
    specialization: 'Business Analytics, Enterprise IT Systems & Database Architecture',
    experience: '15+ Years',
    bio: 'Assistant Professor with dual expertise in commerce and computer science. Mentors students in management information systems (MIS), financial modeling, and modern business data analytics.',
    photoUrl: facDeepakBansal
  },
  {
    id: 'padma-mishra',
    name: 'Mr. Padma Kanta Mishra',
    designation: 'Faculty in Accounting & Financial Management',
    department: 'Department of Commerce',
    departmentTag: 'Department of Commerce',
    qualifications: 'I.C.W.A (Inter), M.Phil. Commerce (Kurukshetra University), M.Com. (Utkal University), B.Com. (Hons.), UGC NET (Commerce)',
    specialization: 'Cost Accounting, Managerial Finance & Working Capital Strategy',
    experience: '15+ Years',
    bio: 'Senior faculty member in Commerce & Accounting with deep domain expertise in cost accounting, working capital strategy, managerial finance, and professional exam preparation.',
    photoUrl: facPadmaMishra
  },
  {
    id: 'umang-gupta',
    name: 'Dr. Umang Gupta',
    designation: 'Faculty in General Management & Organizational Strategy',
    department: 'Department of Management Studies',
    departmentTag: 'Department of Management',
    qualifications: 'Ph.D. (Indian Institute of Technology, Roorkee), MBA (DEI Agra), BBA (DEI Agra), UGC NET JRF/SRF (Management)',
    specialization: 'Organizational Behavior, Strategic Management & Human Capital',
    experience: '10+ Years',
    bio: 'Ph.D. from IIT Roorkee specializing in organizational behavior, strategic management, and decision sciences with active focus on real-world case study methodologies.',
    photoUrl: facUmangGupta
  },
  {
    id: 'goutham-sandilya',
    name: 'Mr. Goutham Sandilya Avadanam',
    designation: 'Faculty in Finance & Corporate Strategy',
    department: 'Department of Management Studies',
    departmentTag: 'Department of Management',
    qualifications: 'Fellow in Business Administration (Scholar, IIT Roorkee), PGDM (IMT Hyderabad), B.Com (Osmania University)',
    specialization: 'Capital Markets, Corporate Valuation & Quantitative Finance',
    experience: '10+ Years',
    bio: 'Doctoral scholar at IIT Roorkee with research focus on capital markets, corporate valuations, and quantitative financial planning, bridging industry practice with theory.',
    photoUrl: facGouthamSandilya
  }
];

/**
 * Shape a database/fallback faculty record for the landing carousel card.
 */
export function toFacultyCard(faculty, index = 0) {
  const name = facultyName(faculty);
  return {
    id: faculty?.id ?? `faculty-card-${index}`,
    name,
    designation: faculty?.designation || faculty?.position || 'Faculty Member',
    department: facultyDepartment(faculty),
    credential:
      faculty?.qualifications ||
      faculty?.qualification ||
      faculty?.credential ||
      faculty?.specialization ||
      '',
    photoUrl: resolveFacultyPhoto(name, faculty?.photoUrl || faculty?.photo)
  };
}

/**
 * Shape a database/fallback faculty record for the full faculty directory.
 */
export function toFacultyDirectoryEntry(faculty, index = 0) {
  const name = facultyName(faculty);
  const department = facultyDepartment(faculty);
  return {
    id: faculty?.id ?? `faculty-directory-${index}`,
    name,
    position: faculty?.designation || faculty?.position || 'Faculty Member',
    department,
    departmentTag:
      faculty?.departmentTag ||
      (String(faculty?.designation || '').toLowerCase().includes('principal')
        ? "Principal's Desk"
        : department),
    photo: resolveFacultyPhoto(name, faculty?.photoUrl || faculty?.photo),
    qualifications:
      faculty?.qualifications || faculty?.qualification || 'Not specified',
    specialisation:
      faculty?.specialization ||
      faculty?.specialisation ||
      'General academic mentorship',
    profile: faculty?.bio || faculty?.profile || '',
    email: faculty?.email || '',
    phone: faculty?.phone || '',
    experience: faculty?.experience || ''
  };
}
