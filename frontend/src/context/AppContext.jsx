import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient, resolveAssetUrl } from '../api/apiClient';
import { normalizeNoticeCategory } from '../utils/noticeUtils';
import {
  INITIAL_SETTINGS,
  INITIAL_COURSES,
  INITIAL_NOTICES,
  INITIAL_FACULTY,
  INITIAL_GALLERY,
  INITIAL_HERO_SLIDES,
  INITIAL_TESTIMONIALS,
  INITIAL_GOVERNORS,
  INITIAL_MANAGING_COMMITTEE,
  INITIAL_ADVISORY_COUNCIL,
  INITIAL_APPROVALS,
  INITIAL_PUBLIC_DISCLOSURES,
  INITIAL_SOCIAL_INITIATIVES,
  INITIAL_DOWNLOAD_ASSETS,
  INITIAL_SCHOLARSHIPS
} from '../data/mockData';

import {
  imgPgPrincipalDesk,
  infraClassroom,
  imgPgLectureHall,
  library1,
  library2,
  infraComputerCentre,
  imgCh1,
  imgChConference,
  imgPgStudentFest,
  imgPgMediaBriefing
} from '../assets/assetImages';

const AppContext = createContext();

const DEFAULT_SETTINGS = {
  ...INITIAL_SETTINGS
};

const DEFAULT_PRINCIPAL_DESK = {
  badgeText: "PRINCIPAL & PROFESSOR",
  headline: "Principal's Desk",
  photoUrl: imgPgPrincipalDesk,
  quote: "Welcome to IIF College of Commerce and Management Studies (IIF CCMS), Greater Noida. Our institution stands on the bedrock of academic integrity, intellectual curiosity, and professional readiness.",
  bodyContent: "Affiliated to Chaudhary Charan Singh University, Meerut (accredited NAAC A++), our programs in Commerce, Management, and Arts are structured to equip students with both theoretical depth and functional expertise.\n\nUnder the visionary guidelines of the National Education Policy (NEP 2020), we emphasize interdisciplinary learning, continuous internal assessment, research exposure, and active personality development. Our sprawling 6.47-acre campus provides students with state-of-the-art computer labs, an expansive 55,000+ volume library, sports fields, and seminar auditoriums.",
  active: true
};

const DEFAULT_FACILITY_ITEMS = [
  {
    id: 1,
    sectionType: "CLASSROOM",
    title: "Digital Smart Lecterns & AV Recording",
    badge: "LEARNING SPACES",
    description: "Equipped with interactive pen displays, sound reinforcement systems, and lecture capture for hybrid learning.",
    statValue: "",
    statLabel: "",
    photoUrl: infraClassroom,
    active: true
  },
  {
    id: 2,
    sectionType: "CLASSROOM",
    title: "Amphitheater Seating for Case Discussions",
    badge: "LEARNING SPACES",
    description: "Tiered horseshoe layouts promoting active peer debates, financial model walk-throughs, and group presentations.",
    statValue: "",
    statLabel: "",
    photoUrl: imgPgLectureHall,
    active: true
  },
  {
    id: 3,
    sectionType: "LIBRARY",
    title: "Books in Finance & Accounting",
    badge: "KNOWLEDGE RESOURCE CENTER",
    description: "The Knowledge Center is housed in over 15,000 sq feet space (extendable to 30,000 sq. feet space) on one single floor.",
    statValue: "55,000+",
    statLabel: "Books in Finance & Accounting",
    photoUrl: library1,
    active: true
  },
  {
    id: 4,
    sectionType: "LIBRARY",
    title: "Journals Subscribed (250+ Abroad)",
    badge: "KNOWLEDGE RESOURCE CENTER",
    description: "IIF library acts as a depository library of UNCTAD, WIDER, IMF and over 20 countries' central banks.",
    statValue: "1,000+",
    statLabel: "Journals Subscribed (250+ Abroad)",
    photoUrl: library2,
    active: true
  },
  {
    id: 5,
    sectionType: "COMPUTER_CENTRE",
    title: "IBM Servers & Pentium Workstations",
    badge: "HIGH PERFORMANCE COMPUTING",
    description: "Dedicated computing lab with 20 nodes, student laptops, and high-spec peripherals for accounting simulations.",
    statValue: "",
    statLabel: "",
    photoUrl: infraComputerCentre,
    active: true
  },
  {
    id: 6,
    sectionType: "COMPUTER_CENTRE",
    title: "24-Hour Leased Line Connectivity",
    badge: "HIGH PERFORMANCE COMPUTING",
    description: "Uninterrupted internet bandwidth powering online research databases, DELNET, and statistical software.",
    statValue: "",
    statLabel: "",
    photoUrl: imgCh1,
    active: true
  }
];

const DEFAULT_CAMPUS_UPDATES = [
  {
    id: 1,
    updateType: "CONFERENCE",
    title: "International Research Conference on Financial Sector Reforms & Sustainable Growth",
    category: "ACADEMIC SUMMITS",
    subtitle: "250+ delegates from 18 countries including RBI, World Bank, IIMs, and IITs",
    description: "Presentation of 86 peer-reviewed technical research papers in financial engineering and green finance, plus special issue publication in Finance India.",
    eventDate: "2026-03-15",
    photoUrl: imgChConference,
    active: true
  },
  {
    id: 2,
    updateType: "STUDENT_ACTIVITY",
    title: "Annual Cultural Fest & Talent Showcase",
    category: "CULTURAL CELEBRATION",
    subtitle: "Student Council Cultural Program",
    description: "Vibrant musical performances, dramatic enactments, and inter-collegiate dance competitions organized by the Student Council.",
    eventDate: "2026-02-20",
    photoUrl: imgPgStudentFest,
    active: true
  },
  {
    id: 3,
    updateType: "MEDIA_COVERAGE",
    title: "Economic Policy Press Coverage",
    category: "PRESS & BROADCAST",
    subtitle: "Faculty views in premier financial dailies",
    description: "Highlights of IIF CCMS intellectual contributions, faculty interviews on national television, and press coverage.",
    eventDate: "2026-01-18",
    photoUrl: imgPgMediaBriefing,
    active: true
  }
];

const DEFAULT_WEBLINKS = [
  { id: 1, title: "CCSU Official Webpage", url: "https://www.ccsuniversity.ac.in/", badge: "Main University Desk", description: "Central statutory web portal of Chaudhary Charan Singh University, Meerut.", active: true },
  { id: 2, title: "CCSU Admission Weblink", url: "https://ccsuadmission.in/", badge: "Admissions & Registration", description: "University enrollment portal for undergraduate and postgraduate registrations.", active: true },
  { id: 3, title: "CCSU Exam Form Portal", url: "https://ccsuniversityweb.in/ExamForm/ExamFormLinks.aspx", badge: "Examinations", description: "Direct portal for semester examination form submission.", active: true },
  { id: 4, title: "University Result Portal", url: "https://result.ccsuniversity.ac.in/", badge: "Results & Grade Cards", description: "Direct verification of official semester exam results, marks sheets, and transcripts.", active: true },
  { id: 5, title: "UGC NEP 2020 Portal", url: "https://education-policy.ccsuniversity.ac.in/ccsuniversity.ac.in/ccsu/education-policy.html", badge: "NEP Curricula & Syllabi", description: "National Education Policy guidelines, ordinances, credit structures, and semester syllabi.", active: true }
];

const DEFAULT_FEE_PARTICULARS = [
  { id: 1, itemNo: 1, particularName: "Application Form Fee", amount: 1000, categoryLabel: "At IIF & CCSU Portal as applicable", active: true },
  { id: 2, itemNo: 2, particularName: "Admission Fee", amount: 5000, categoryLabel: "Non-Refundable", active: true },
  { id: 3, itemNo: 3, particularName: "Security Deposit", amount: 10000, categoryLabel: "Refundable", active: true },
  { id: 4, itemNo: 4, particularName: "Alumni Fee", amount: 10000, categoryLabel: "One Time", active: true }
];

// Shared taxonomy for the Campus Highlights matrix and the Photo Gallery.
// Kept in sync with MediaService.DEFAULT_GALLERY_CATEGORIES on the backend.
const DEFAULT_GALLERY_CATEGORIES = [
  'Students Activity',
  'Seminars',
  'Infrastructure',
  'Library',
  'Foreign Dignitary',
  'Official Dignitary',
  'MoU Signing'
];

// Backend lookup tables (mirrors the seed data in V1__init_schema.sql).
const DEPARTMENT_IDS = {
  'Department of Management Studies': 1,
  'Management Studies': 1,
  'Institutional Leadership': 1,
  'Department of Commerce': 2,
  'Commerce & Accounting': 2,
  'Department of Humanities & Liberal Arts': 3,
  'Humanities & Social Sciences': 3
};

// Maps Spring site_configuration keys to the camelCase keys used by the UI.
const CONFIG_TO_SETTING = {
  marquee_alert_text: 'announcementTicker',
  emergency_helpline: 'phonePrimary',
  admission_whatsapp: 'phoneSecondary',
  official_email: 'emailGeneral',
  admissions_email: 'emailAdmissions',
  campus_address: 'campusAddress',
  anti_ragging_helpline: 'antiRaggingHelpline'
};

const SETTING_TO_CONFIG = Object.fromEntries(
  Object.entries(CONFIG_TO_SETTING).map(([configKey, settingKey]) => [settingKey, configKey])
);

function parseJsonArray(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function groupSubjects(subjects) {
  if (!Array.isArray(subjects) || subjects.length === 0) return [];
  const grouped = {};
  subjects.forEach(subject => {
    const sem = Number(subject.semesterNumber || 1);
    if (!grouped[sem]) grouped[sem] = [];
    grouped[sem].push({
      code: subject.subjectCode,
      name: subject.subjectName,
      type: subject.paperType || 'Core',
      credits: subject.credits
    });
  });
  return Object.entries(grouped)
    .map(([sem, items]) => ({ sem: Number(sem), subjects: items }))
    .sort((a, b) => a.sem - b.sem);
}

function toFriendlyCourseCode(rawCode) {
  const raw = String(rawCode || '').toUpperCase().trim();
  if (raw.startsWith('BBA')) return 'BBA';
  if (raw.startsWith('BCOM') || raw.startsWith('B.COM')) return 'B.Com';
  if (raw === 'BA' || /^BA[\s\-.]/.test(raw) || raw.startsWith('B.A')) return 'B.A.';
  return rawCode || '';
}

function mapCourseFromApi(course) {
  if (!course) return course;
  const careerScope = parseJsonArray(course.careerScopeJson);
  const highlights = parseJsonArray(course.highlightsJson);
  const semesters = groupSubjects(course.subjects);
  return {
    ...course,
    courseCode: course.courseCode || course.code,
    code: toFriendlyCourseCode(course.courseCode || course.code),
    degree: course.degree || `${course.durationYears || 3} Years (${course.totalSemesters || 6} Semesters)`,
    annualFee: Number(course.annualTuitionFee ?? course.annualFee ?? 0),
    perSemesterFee: Number(
      course.perSemesterFee ?? Math.round((course.annualTuitionFee || course.annualFee || 0) / 2)
    ),
    tourFee: Number(course.tourFee || 0),
    examFee: Number(course.otherCharges ?? course.examFee ?? 0),
    eligibility: course.eligibilityCriteria || course.eligibility || '',
    description: course.fullDescription || course.description || '',
    isAdmissionsOpen: course.admissionsOpen !== false,
    syllabusUrl: resolveAssetUrl(course.syllabusPdfUrl) || course.syllabusUrl || '#',
    postcardImageUrl: resolveAssetUrl(course.postcardImageUrl),
    careerScope: careerScope.length ? careerScope : (course.careerScope || []),
    highlights: highlights.length ? highlights : (course.highlights || []),
    semesters: semesters.length ? semesters : (course.semesters || [])
  };
}

function mapNoticeFromApi(notice) {
  if (!notice) return notice;
  return {
    ...notice,
    category: normalizeNoticeCategory(notice.category),
    pinned: !!notice.pinned,
    active: notice.active !== false,
    isPinned: !!notice.pinned,
    isActive: notice.active !== false,
    publishDate: notice.publishDate,
    date: notice.publishDate,
    attachmentUrl: resolveAssetUrl(notice.attachmentUrl),
    attachmentLabel: notice.attachmentLabel || (notice.attachmentUrl ? 'Official Circular PDF' : '')
  };
}

function mapFacultyFromApi(faculty) {
  if (!faculty) return faculty;
  const qualifications = faculty.qualifications || faculty.qualification || '';
  const departmentLabels = {
    'Management Studies': 'Department of Management Studies',
    'Commerce & Accounting': 'Department of Commerce',
    'Humanities & Social Sciences': 'Department of Humanities & Liberal Arts'
  };
  const rawDepartment = faculty.department?.name || faculty.department;
  return {
    ...faculty,
    name: faculty.fullName || faculty.name,
    qualification: qualifications,
    qualifications,
    specialization: faculty.specialization || faculty.specialisation || '',
    experience: faculty.experience || (faculty.experienceYears ? `${faculty.experienceYears}+ Years` : ''),
    phone: faculty.phone || '',
    department: departmentLabels[rawDepartment] || rawDepartment || 'Department of Management Studies',
    photoUrl: resolveAssetUrl(faculty.photoUrl)
  };
}

function mapTestimonialFromApi(testimonial) {
  if (!testimonial) return testimonial;
  const photoUrl = resolveAssetUrl(testimonial.photoUrl);
  const category = testimonial.roleOrCategory || testimonial.category || 'Student';
  return {
    ...testimonial,
    name: testimonial.studentName || testimonial.name,
    category,
    programme: testimonial.program || testimonial.programme,
    role: testimonial.companyOrDesignation || testimonial.role,
    designation: testimonial.companyOrDesignation || testimonial.designation,
    batch: testimonial.batch || '',
    rating: Number(testimonial.rating ?? 5),
    videoUrl: testimonial.videoUrl || '',
    quote: testimonial.quoteText || testimonial.quote,
    photoUrl,
    photo: photoUrl || testimonial.photo || '',
    tag: testimonial.tag || [category, testimonial.program].filter(Boolean).join(' • '),
    isActive: testimonial.active !== false
  };
}

function mapSettingsFromConfig(config) {
  const mapped = {};
  Object.entries(config || {}).forEach(([key, value]) => {
    mapped[CONFIG_TO_SETTING[key] || key] = value;
  });
  return mapped;
}

function mapGalleryFromApi(item) {
  if (!item) return item;
  const imageUrl = resolveAssetUrl(item.imageUrl);
  const caption = item.caption || '';
  return {
    ...item,
    imageUrl,
    photoUrl: imageUrl,
    badge: item.badge || item.category || 'Campus Highlights',
    label: item.title || item.category || 'Campus Highlight',
    description: caption,
    caption,
    displayOrder: Number(item.displayOrder ?? 0),
    active: item.active !== false,
    isActive: item.active !== false
  };
}

function sortGalleryItems(items) {
  return [...items].sort((a, b) => {
    const orderDiff = Number(a.displayOrder || 0) - Number(b.displayOrder || 0);
    if (orderDiff !== 0) return orderDiff;
    return Number(b.id || 0) - Number(a.id || 0);
  });
}

function mergeGalleryCategories(...sources) {
  const merged = [];
  sources.forEach(source => {
    (Array.isArray(source) ? source : []).forEach(category => {
      const value = String(category || '').trim();
      if (value && !merged.includes(value)) merged.push(value);
    });
  });
  return merged;
}

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [applications, setApplications] = useState([]);
  const [faculty, setFaculty] = useState(INITIAL_FACULTY);
  const [gallery, setGallery] = useState(INITIAL_GALLERY);
  const [galleryCategories, setGalleryCategories] = useState(DEFAULT_GALLERY_CATEGORIES);
  const [inquiries, setInquiries] = useState([]);
  const [heroSlides, setHeroSlides] = useState(INITIAL_HERO_SLIDES);
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);
  const [governors, setGovernors] = useState(INITIAL_GOVERNORS);
  const [managingCommittee, setManagingCommittee] = useState(INITIAL_MANAGING_COMMITTEE);
  const [advisoryCouncil, setAdvisoryCouncil] = useState(INITIAL_ADVISORY_COUNCIL);
  const [approvals, setApprovals] = useState(INITIAL_APPROVALS);
  const [publicDisclosures, setPublicDisclosures] = useState(INITIAL_PUBLIC_DISCLOSURES);
  const [socialInitiatives, setSocialInitiatives] = useState(INITIAL_SOCIAL_INITIATIVES);
  const [downloadAssets, setDownloadAssets] = useState(INITIAL_DOWNLOAD_ASSETS);
  const [scholarships, setScholarships] = useState(INITIAL_SCHOLARSHIPS);
  const [principalDesk, setPrincipalDesk] = useState(DEFAULT_PRINCIPAL_DESK);
  const [facilityItems, setFacilityItems] = useState(DEFAULT_FACILITY_ITEMS);
  const [campusUpdates, setCampusUpdates] = useState(DEFAULT_CAMPUS_UPDATES);
  const [weblinks, setWeblinks] = useState(DEFAULT_WEBLINKS);
  const [feeParticulars, setFeeParticulars] = useState(DEFAULT_FEE_PARTICULARS);
  const [dashboardStats, setDashboardStats] = useState(null);

  // 8. Accessibility Font Size Scaling System (A+, A, A-)
  const [fontSizeIndex, setFontSizeIndex] = useState(() => {
    const saved = localStorage.getItem('iifccms_font_level');
    if (saved !== null) {
      const idx = parseInt(saved, 10);
      if (!isNaN(idx) && idx >= 0 && idx <= 5) {
        return idx;
      }
    }
    return 2; // Default 14.5px (level 0: 100%)
  });

  // Global Toast / Flash Alert
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = "success") => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const FONT_SCALING_LEVELS = [
    { level: -2, size: 12.5, label: "86%" },
    { level: -1, size: 13.5, label: "93%" },
    { level: 0, size: 14.5, label: "100% Normal" },
    { level: 1, size: 16.0, label: "110%" },
    { level: 2, size: 17.5, label: "120%" },
    { level: 3, size: 19.0, label: "131%" }
  ];

  const increaseFontSize = () => {
    setFontSizeIndex(prev => {
      const next = Math.min(prev + 1, FONT_SCALING_LEVELS.length - 1);
      if (next !== prev) {
        showToast(`Font Size: ${FONT_SCALING_LEVELS[next].label}`, "info");
      }
      return next;
    });
  };

  const resetFontSize = () => {
    setFontSizeIndex(2);
    showToast("Font Size: Standard (100%)", "info");
  };

  const decreaseFontSize = () => {
    setFontSizeIndex(prev => {
      const next = Math.max(prev - 1, 0);
      if (next !== prev) {
        showToast(`Font Size: ${FONT_SCALING_LEVELS[next].label}`, "info");
      }
      return next;
    });
  };

  // Sync font size to document root across every page
  useEffect(() => {
    const current = FONT_SCALING_LEVELS[fontSizeIndex] || FONT_SCALING_LEVELS[2];
    document.documentElement.style.fontSize = `${current.size}px`;
    localStorage.setItem('iifccms_font_level', fontSizeIndex.toString());
  }, [fontSizeIndex]);

  // Unified Multipart Upload Helper (Admin or Public) -> returns resolved URL
  const uploadFile = async (file, folder = 'general', isPublic = false) => {
    try {
      const res = isPublic
        ? await apiClient.uploadPublicFile(file, folder)
        : await apiClient.uploadAdminFile(file, folder);
      return resolveAssetUrl(res.fileUrl);
    } catch {
      // Fallback to local data URL if backend is offline
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve(ev.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }
  };

  // Converts an inline data URL (photo/signature) into an uploaded backend file.
  const uploadDataUrl = async (dataUrl, folder = 'applications') => {
    if (!dataUrl || !dataUrl.startsWith('data:')) return dataUrl;
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const extension = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
      const file = new File([blob], `upload-${Date.now()}.${extension}`, { type: blob.type });
      return await uploadFile(file, folder, true);
    } catch {
      return dataUrl;
    }
  };

  // Hydrate live data from Spring Boot Backend API on mount
  useEffect(() => {
    let active = true;
    const hydrate = async () => {
      const [
        coursesRes, noticesRes, facultyRes, govRes, principalRes,
        approvalsRes, disclosuresRes, socialRes, scholarshipsRes,
        feePartRes, facilitiesRes, galleryRes, galleryCatRes, heroRes, testimonialsRes,
        updatesRes, weblinksRes, configRes
      ] = await Promise.allSettled([
        apiClient.getPublicCourses(),
        apiClient.getPublicNotices(),
        apiClient.getPublicFaculty(),
        apiClient.getPublicGovernance(),
        apiClient.getPublicPrincipalDesk(),
        apiClient.getPublicRegulatoryDocs('APPROVAL_AFFILIATION'),
        apiClient.getPublicRegulatoryDocs('PUBLIC_DISCLOSURE'),
        apiClient.getPublicSocialInitiatives(),
        apiClient.getPublicScholarships(),
        apiClient.getPublicFeeParticulars(),
        apiClient.getPublicFacilities(),
        apiClient.getPublicGallery(),
        apiClient.getPublicGalleryCategories(),
        apiClient.getPublicHeroSlides(),
        apiClient.getPublicTestimonials(),
        apiClient.getPublicCampusUpdates(),
        apiClient.getPublicWeblinks(),
        apiClient.getPublicConfigurations()
      ]);

      if (!active) return;
      const failures = [];

      // Synchronized batch update: apply live backend data ONLY when a valid,
      // non-empty response arrives. When offline or empty, keep static defaults
      // so every section and page displays immediately without loading spinners.
      if (coursesRes.status === 'fulfilled' && Array.isArray(coursesRes.value) && coursesRes.value.length > 0) {
        setCourses(coursesRes.value.map(mapCourseFromApi));
      } else if (coursesRes.status === 'rejected') {
        failures.push('courses');
      }

      if (noticesRes.status === 'fulfilled' && Array.isArray(noticesRes.value) && noticesRes.value.length > 0) {
        setNotices(noticesRes.value.map(mapNoticeFromApi));
      } else if (noticesRes.status === 'rejected') {
        failures.push('notices');
      }

      if (facultyRes.status === 'fulfilled' && Array.isArray(facultyRes.value) && facultyRes.value.length > 0) {
        setFaculty(facultyRes.value.map(mapFacultyFromApi));
      } else if (facultyRes.status === 'rejected') {
        failures.push('faculty');
      }

      if (govRes.status === 'fulfilled' && Array.isArray(govRes.value) && govRes.value.length > 0) {
        const mapped = govRes.value.map(g => ({
          ...g,
          name: g.fullName,
          designation: g.roleBadge,
          photo: resolveAssetUrl(g.photoUrl),
          photoUrl: resolveAssetUrl(g.photoUrl)
        }));
        const nextGov = mapped.filter(m => m.committeeType === 'board-of-governors');
        const nextMc = mapped.filter(m => m.committeeType === 'managing-committee');
        const nextAdv = mapped.filter(m => m.committeeType === 'advisory-council');
        if (nextGov.length > 0) setGovernors(nextGov);
        if (nextMc.length > 0) setManagingCommittee(nextMc);
        if (nextAdv.length > 0) setAdvisoryCouncil(nextAdv);
      } else if (govRes.status === 'rejected') {
        failures.push('governance');
      }

      if (principalRes.status === 'fulfilled' && Array.isArray(principalRes.value) && principalRes.value.length > 0) {
        const p = principalRes.value[0];
        setPrincipalDesk({ ...DEFAULT_PRINCIPAL_DESK, ...p, photoUrl: resolveAssetUrl(p.photoUrl) || DEFAULT_PRINCIPAL_DESK.photoUrl });
      } else if (principalRes.status === 'rejected') {
        failures.push('principal-desk');
      }

      if (approvalsRes.status === 'fulfilled' && Array.isArray(approvalsRes.value) && approvalsRes.value.length > 0) {
        setApprovals(approvalsRes.value.map(d => ({ ...d, date: d.issueDate, fileUrl: resolveAssetUrl(d.fileUrl) })));
      } else if (approvalsRes.status === 'rejected') {
        failures.push('approvals');
      }

      if (disclosuresRes.status === 'fulfilled' && Array.isArray(disclosuresRes.value) && disclosuresRes.value.length > 0) {
        setPublicDisclosures(disclosuresRes.value.map(d => ({ ...d, date: d.issueDate, fileUrl: resolveAssetUrl(d.fileUrl) })));
      } else if (disclosuresRes.status === 'rejected') {
        failures.push('disclosures');
      }

      if (socialRes.status === 'fulfilled' && Array.isArray(socialRes.value) && socialRes.value.length > 0) {
        setSocialInitiatives(socialRes.value.map(s => ({ ...s, date: s.eventDate, photoUrl: resolveAssetUrl(s.photoUrl) })));
      } else if (socialRes.status === 'rejected') {
        failures.push('social-initiatives');
      }

      if (scholarshipsRes.status === 'fulfilled' && Array.isArray(scholarshipsRes.value) && scholarshipsRes.value.length > 0) {
        setScholarships(scholarshipsRes.value.map(s => ({ ...s, isActive: s.active })));
      } else if (scholarshipsRes.status === 'rejected') {
        failures.push('scholarships');
      }

      if (feePartRes.status === 'fulfilled' && Array.isArray(feePartRes.value) && feePartRes.value.length > 0) {
        setFeeParticulars(feePartRes.value);
      } else if (feePartRes.status === 'rejected') {
        failures.push('fee-particulars');
      }

      if (facilitiesRes.status === 'fulfilled' && Array.isArray(facilitiesRes.value) && facilitiesRes.value.length > 0) {
        setFacilityItems(facilitiesRes.value.map(f => ({ ...f, photoUrl: resolveAssetUrl(f.photoUrl) })));
      } else if (facilitiesRes.status === 'rejected') {
        failures.push('facilities');
      }

      if (galleryRes.status === 'fulfilled' && Array.isArray(galleryRes.value) && galleryRes.value.length > 0) {
        const mappedGallery = sortGalleryItems(galleryRes.value.map(mapGalleryFromApi));
        setGallery(mappedGallery);
        setGalleryCategories(mergeGalleryCategories(
          DEFAULT_GALLERY_CATEGORIES,
          galleryCatRes.status === 'fulfilled' ? galleryCatRes.value : [],
          mappedGallery.map(item => item.category)
        ));
      } else if (galleryRes.status === 'rejected') {
        failures.push('gallery');
      }

      if (heroRes.status === 'fulfilled' && Array.isArray(heroRes.value) && heroRes.value.length > 0) {
        setHeroSlides(heroRes.value.map(h => ({ ...h, bgImage: resolveAssetUrl(h.bgImageUrl), isActive: h.active })));
      } else if (heroRes.status === 'rejected') {
        failures.push('hero-slides');
      }

      if (testimonialsRes.status === 'fulfilled' && Array.isArray(testimonialsRes.value) && testimonialsRes.value.length > 0) {
        setTestimonials(testimonialsRes.value.map(mapTestimonialFromApi));
      } else if (testimonialsRes.status === 'rejected') {
        failures.push('testimonials');
      }

      if (updatesRes.status === 'fulfilled' && Array.isArray(updatesRes.value) && updatesRes.value.length > 0) {
        setCampusUpdates(updatesRes.value.map(u => ({ ...u, photoUrl: resolveAssetUrl(u.photoUrl) })));
      } else if (updatesRes.status === 'rejected') {
        failures.push('campus-updates');
      }

      if (weblinksRes.status === 'fulfilled' && Array.isArray(weblinksRes.value) && weblinksRes.value.length > 0) {
        setWeblinks(weblinksRes.value);
      } else if (weblinksRes.status === 'rejected') {
        failures.push('weblinks');
      }

      if (configRes.status === 'fulfilled' && configRes.value && typeof configRes.value === 'object' && Object.keys(configRes.value).length > 0) {
        setSettings(prev => ({ ...prev, ...mapSettingsFromConfig(configRes.value) }));
      } else if (configRes.status === 'rejected') {
        failures.push('configurations');
      }

      if (failures.length > 0) {
        console.warn('IIFCCMS backend offline/partial — using default static data for:', failures);
      }
    };

    hydrate();
    return () => { active = false; };
  }, []);

  // Fetch the authenticated admin records (applications, inquiries, metrics and
  // all courses including the ones with admissions closed).
  const refreshAdminData = async () => {
    const token = localStorage.getItem('iifccms_auth_token');
    if (!token) return;

    const [admRes, inqRes, statsRes, coursesRes, noticesRes, testimonialsRes, galleryRes, galleryCatRes] = await Promise.allSettled([
      apiClient.getAdminAdmissions(),
      apiClient.getAdminInquiries(),
      apiClient.getDashboardStats(),
      apiClient.getAdminCourses(),
      apiClient.getAdminNotices(),
      apiClient.getAdminTestimonials(),
      apiClient.getAdminGallery(),
      apiClient.getAdminGalleryCategories()
    ]);

    if (admRes.status === 'fulfilled' && admRes.value?.content) {
      setApplications(admRes.value.content.map(a => ({
        ...a,
        courseCode: a.programme || a.course?.courseCode || 'BBA',
        courseTitle: a.course?.title || a.programme,
        phone: a.phoneNumber,
        scholarshipTier: a.scholarshipApplied,
        scholarshipPercent: Number(a.scholarshipPercentage || 0),
        photoUrl: resolveAssetUrl(a.photoUrl),
        signatureUrl: resolveAssetUrl(a.signatureUrl)
      })));
    }

    if (inqRes.status === 'fulfilled' && inqRes.value?.content) {
      setInquiries(inqRes.value.content);
    }

    if (statsRes.status === 'fulfilled' && statsRes.value) {
      setDashboardStats(statsRes.value);
    }

    if (coursesRes.status === 'fulfilled' && Array.isArray(coursesRes.value)) {
      setCourses(coursesRes.value.map(mapCourseFromApi));
    }

    if (noticesRes.status === 'fulfilled' && Array.isArray(noticesRes.value)) {
      setNotices(noticesRes.value.map(mapNoticeFromApi));
    }

    if (testimonialsRes.status === 'fulfilled' && Array.isArray(testimonialsRes.value)) {
      setTestimonials(testimonialsRes.value.map(mapTestimonialFromApi));
    }

    if (galleryRes.status === 'fulfilled' && Array.isArray(galleryRes.value)) {
      const mappedGallery = sortGalleryItems(galleryRes.value.map(mapGalleryFromApi));
      setGallery(mappedGallery);
      setGalleryCategories(mergeGalleryCategories(
        DEFAULT_GALLERY_CATEGORIES,
        galleryCatRes.status === 'fulfilled' ? galleryCatRes.value : [],
        mappedGallery.map(item => item.category)
      ));
    }
  };

  // Keep admin data in sync immediately after login without a full page reload.
  useEffect(() => {
    const handleAuthChange = () => {
      const token = localStorage.getItem('iifccms_auth_token');
      if (token) {
        refreshAdminData();
      } else {
        setDashboardStats(null);
        apiClient.getPublicCourses()
          .then(res => {
            if (Array.isArray(res)) setCourses(res.map(mapCourseFromApi));
          })
          .catch(() => {});
      }
    };

    window.addEventListener('iifccms:auth-changed', handleAuthChange);
    refreshAdminData();

    return () => window.removeEventListener('iifccms:auth-changed', handleAuthChange);
  }, []);

  // Notice Actions
  const addNotice = async (newNotice) => {
    const category = normalizeNoticeCategory(newNotice.category);
    try {
      const saved = await createNoticeApi({
        title: newNotice.title,
        content: newNotice.content,
        publishDate: newNotice.publishDate || new Date().toISOString().split('T')[0],
        attachmentUrl: newNotice.attachmentUrl || null,
        pinned: !!(newNotice.isPinned || newNotice.pinned),
        active: newNotice.isActive !== false
      }, undefined, category);

      const mapped = {
        ...newNotice,
        ...mapNoticeFromApi(saved),
        category: normalizeNoticeCategory(saved.category || category)
      };
      setNotices(prev => [mapped, ...prev]);
      showToast("Notice published to the public portal!");
      return mapped;
    } catch (error) {
      console.error('Failed to create notice:', error);
      showToast(error.message || "Could not publish the notice. Please try again.", "error");
      return null;
    }
  };

  const updateNotice = async (id, updatedFields) => {
    const existing = notices.find(n => n.id === id) || {};
    const merged = { ...existing, ...updatedFields };
    const category = normalizeNoticeCategory(merged.category);
    const pinned = updatedFields.isPinned !== undefined
      ? !!updatedFields.isPinned
      : !!(merged.isPinned || merged.pinned);
    const active = updatedFields.isActive !== undefined
      ? updatedFields.isActive !== false
      : merged.isActive !== false;
    try {
      const saved = await updateNoticeApi(id, {
        title: merged.title,
        content: merged.content,
        publishDate: merged.publishDate,
        expiryDate: merged.expiryDate || null,
        attachmentUrl: merged.attachmentUrl || null,
        pinned,
        active
      }, undefined, category);

      const mapped = {
        ...merged,
        ...mapNoticeFromApi(saved),
        category: normalizeNoticeCategory(saved.category || category)
      };
      setNotices(prev => prev.map(n => n.id === id ? mapped : n));
      showToast("Notice updated successfully!");
      return mapped;
    } catch (error) {
      console.error('Failed to update notice:', error);
      showToast(error.message || "Could not update the notice. Please try again.", "error");
      return null;
    }
  };

  const deleteNotice = async (id) => {
    try {
      await apiClient.deleteNotice(id);
      setNotices(prev => prev.filter(n => n.id !== id));
      showToast("Notice circular removed from system.", "info");
    } catch (error) {
      console.error('Failed to delete notice:', error);
      showToast(error.message || "Could not delete the notice. Please try again.", "error");
    }
  };

  const toggleNoticePin = async (id) => {
    const target = notices.find(n => n.id === id);
    if (target) {
      await updateNotice(id, { ...target, isPinned: !target.isPinned });
    }
  };

  // Course Actions
  // Builds the backend payload from the admin form / context course shape.
  const buildCoursePayload = (fields = {}, existing = {}) => {
    const annualFee = Number(fields.annualFee ?? existing.annualFee ?? existing.annualTuitionFee ?? 0);
    const highlights = fields.highlights ?? existing.highlights ?? [];
    const careerScope = fields.careerScope ?? existing.careerScope ?? [];
    const payload = {
      courseCode: fields.courseCode || fields.code || existing.courseCode || existing.code || '',
      title: fields.title ?? existing.title ?? '',
      dept: fields.dept ?? existing.dept ?? '',
      collegeCode: fields.collegeCode ?? existing.collegeCode ?? '',
      shortDescription: fields.tagline ?? fields.shortDescription ?? existing.tagline ?? existing.shortDescription ?? '',
      fullDescription: fields.description ?? fields.fullDescription ?? existing.description ?? existing.fullDescription ?? '',
      durationYears: Number(fields.durationYears ?? existing.durationYears ?? 3),
      totalSemesters: Number(fields.totalSemesters ?? existing.totalSemesters ?? 6),
      eligibilityCriteria: fields.eligibility ?? fields.eligibilityCriteria ?? existing.eligibility ?? existing.eligibilityCriteria ?? '',
      seatIntake: Number(fields.seatIntake ?? existing.seatIntake ?? 0),
      annualTuitionFee: annualFee,
      otherCharges: Number(fields.examFee ?? existing.examFee ?? existing.otherCharges ?? 0),
      syllabusPdfUrl: fields.syllabusPdfUrl ?? existing.syllabusPdfUrl ?? '',
      perSemesterFee: Number(fields.perSemesterFee ?? existing.perSemesterFee ?? Math.round(annualFee / 2)),
      tourFee: Number(fields.tourFee ?? existing.tourFee ?? 0),
      tourNote: fields.tourNote ?? existing.tourNote ?? '',
      tagline: fields.tagline ?? existing.tagline ?? '',
      postcardImageUrl: fields.postcardImageUrl ?? existing.postcardImageUrl ?? '',
      careerScopeJson: JSON.stringify(careerScope),
      highlightsJson: JSON.stringify(highlights),
      admissionsOpen: fields.isAdmissionsOpen ?? fields.admissionsOpen ?? existing.isAdmissionsOpen ?? existing.admissionsOpen ?? true,
      displayOrder: Number(fields.displayOrder ?? existing.displayOrder ?? 0)
    };
    if (Array.isArray(fields.semesters)) {
      payload.subjects = fields.semesters.flatMap(semester =>
        (semester.subjects || []).map(subject => ({
          semesterNumber: Number(semester.sem ?? semester.semesterNumber ?? 1),
          subjectCode: subject.code || subject.subjectCode || '',
          subjectName: subject.name || subject.subjectName || '',
          credits: Number(subject.credits ?? 4),
          paperType: subject.type || subject.paperType || 'Theory'
        }))
      ).filter(subject => subject.subjectName);
    }
    return payload;
  };

  const createCourse = async (fields) => {
    const payload = buildCoursePayload(fields);
    try {
      const saved = await apiClient.createCourse(payload);
      const mapped = mapCourseFromApi(saved);
      setCourses(prev => [...prev, mapped].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)));
      showToast(`Program "${mapped.title}" created successfully!`);
      return mapped;
    } catch (err) {
      showToast(err?.message || 'Unable to create the program. Please check the details.', 'error');
      throw err;
    }
  };

  const updateCourse = async (id, updatedFields) => {
    const existing = courses.find(c => c.id === id) || {};
    const payload = buildCoursePayload(updatedFields, existing);

    try {
      const saved = await apiClient.updateCourse(id, payload);
      setCourses(prev => prev.map(c => c.id === id
        ? { ...c, ...updatedFields, ...mapCourseFromApi(saved) }
        : c
      ));
      showToast("Course details and fee structure updated!");
      return mapCourseFromApi(saved);
    } catch {
      setCourses(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));
      showToast("Course details saved locally (backend unavailable).", "info");
    }
  };

  const deleteCourse = async (id) => {
    try {
      await apiClient.deleteCourse(id);
    } catch {
      showToast('Unable to delete the program from the backend.', 'error');
      return false;
    }
    setCourses(prev => prev.filter(c => c.id !== id));
    showToast('Program removed.', 'info');
    return true;
  };

  const toggleCourseAdmission = async (id) => {
    try { await apiClient.toggleCourseAdmissions(id); } catch {}
    setCourses(prev => prev.map(c => c.id === id ? { ...c, isAdmissionsOpen: !c.isAdmissionsOpen } : c));
    showToast("Course admission status updated!");
  };

  // Admission Actions
  const submitApplication = async (formData) => {
    const normalizeCode = (value = '') => String(value).toUpperCase().replace(/[^A-Z]/g, '');
    const programmeCode = normalizeCode(formData.programme || formData.courseCode);
    const matchedCourse = courses.find(c => {
      const courseCode = normalizeCode(c.code || c.courseCode);
      return courseCode === programmeCode || courseCode.startsWith(programmeCode);
    });

    try {
      const photoUrl = await uploadDataUrl(formData.photoUrl, 'applications');
      const signatureUrl = await uploadDataUrl(formData.signatureUrl, 'applications');

      const ex10 = formData.examinations?.[0] || {};
      const ex12 = formData.examinations?.[1] || {};
      const resolvedPermanentAddress = formData.sameAsMailing
        ? (formData.mailingAddress || formData.permanentAddress || '')
        : (formData.permanentAddress || '');

      const saved = await apiClient.submitApplication({
        ...formData,
        photoUrl,
        signatureUrl,
        permanentAddress: resolvedPermanentAddress,
        phoneNumber: formData.phone || formData.mobile || formData.phoneNumber,
        dateOfBirth: formData.dob || formData.dateOfBirth || null,
        addressLine: formData.address || formData.mailingAddress || formData.addressLine,
        parentName: formData.parentName || formData.fatherName,
        parentPhone: formData.parentPhone || formData.alternatePhone || formData.phone || formData.mobile,
        tenthPercentage: Number(formData.tenthPercentage || ex10.percentage || 0),
        twelfthBoard: formData.twelfthBoard || ex12.board || '',
        twelfthPercentage: Number(formData.twelfthPercentage || ex12.percentage || 0),
        examinationsJson: formData.examinations ? JSON.stringify(formData.examinations) : formData.examinationsJson,
        occupationsJson: formData.occupations ? JSON.stringify(formData.occupations) : formData.occupationsJson,
        weightageJson: formData.weightage ? JSON.stringify(formData.weightage) : formData.weightageJson
      }, matchedCourse?.id);
      const mapped = {
        ...formData,
        ...saved,
        photoUrl: resolveAssetUrl(saved.photoUrl) || photoUrl,
        signatureUrl: resolveAssetUrl(saved.signatureUrl) || signatureUrl,
        courseCode: saved.programme || formData.programme || formData.courseCode,
        courseTitle: saved.course?.title || formData.courseTitle || saved.programme,
        phone: saved.phoneNumber || formData.phone,
        scholarshipTier: saved.scholarshipApplied || formData.scholarshipTier,
        scholarshipPercent: Number(saved.scholarshipPercentage || formData.scholarshipPercent || 0)
      };
      setApplications(prev => [mapped, ...prev]);
      showToast(`Application successfully registered! ID: ${mapped.applicationId}`);
      return mapped;
    } catch (err) {
      console.error('Application submission to backend failed:', err);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const newAppId = `IIFCCMS-2026-${randomSuffix}`;
      const now = new Date();
      const submittedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const newApp = {
        ...formData,
        id: Date.now(),
        applicationId: newAppId,
        status: "SUBMITTED",
        counselorNotes: "Application saved locally because the server could not be reached.",
        submittedAt,
        savedLocally: true
      };
      setApplications(prev => [newApp, ...prev]);
      showToast(`Server unavailable — application saved locally only (email not sent). ID: ${newAppId}`, "error");
      return newApp;
    }
  };

  const updateApplicationStatus = async (id, newStatus, counselorNotes) => {
    try { await apiClient.updateAdmissionStatus(id, newStatus, counselorNotes); } catch {}
    setApplications(prev => prev.map(app => {
      if (app.id === id) {
        return {
          ...app,
          status: newStatus,
          counselorNotes: counselorNotes !== undefined ? counselorNotes : app.counselorNotes
        };
      }
      return app;
    }));
    showToast(`Application status updated to ${newStatus}`);
  };

  const deleteApplication = async (id) => {
    try { await apiClient.deleteAdmission(id); } catch {}
    setApplications(prev => prev.filter(app => app.id !== id));
    showToast("Application record removed.", "info");
  };

  // Faculty Actions
  const addFaculty = async (facultyMember) => {
    const departmentId = DEPARTMENT_IDS[facultyMember.department] || 1;
    try {
      const saved = await apiClient.createFaculty({
        fullName: facultyMember.name || facultyMember.fullName,
        designation: facultyMember.designation,
        qualifications: facultyMember.qualifications || facultyMember.qualification,
        specialization: facultyMember.specialization || facultyMember.specialisation,
        experience: facultyMember.experience,
        phone: facultyMember.phone,
        email: facultyMember.email,
        bio: facultyMember.bio,
        photoUrl: facultyMember.photoUrl,
        displayPriority: facultyMember.displayPriority ?? 0,
        active: facultyMember.isActive !== false
      }, departmentId);
      const mapped = {
        ...facultyMember,
        ...mapFacultyFromApi(saved),
        specialization: facultyMember.specialization,
        experience: facultyMember.experience,
        phone: facultyMember.phone
      };
      setFaculty(prev => [mapped, ...prev]);
      showToast("Faculty profile added to public directory!");
    } catch {
      setFaculty(prev => [{ ...facultyMember, id: Date.now() }, ...prev]);
      showToast("Faculty profile saved locally!");
    }
  };

  const updateFaculty = async (id, fields) => {
    const existing = faculty.find(f => f.id === id) || {};
    const merged = { ...existing, ...fields };
    const departmentId = DEPARTMENT_IDS[merged.department] || 1;
    try {
      const saved = await apiClient.updateFaculty(id, {
        fullName: merged.name || merged.fullName,
        designation: merged.designation,
        qualifications: merged.qualifications || merged.qualification,
        specialization: merged.specialization || merged.specialisation,
        experience: merged.experience,
        phone: merged.phone,
        email: merged.email,
        bio: merged.bio,
        photoUrl: merged.photoUrl,
        displayPriority: merged.displayPriority ?? 0,
        active: merged.isActive !== false
      }, departmentId);
      setFaculty(prev => prev.map(f => f.id === id
        ? { ...f, ...merged, ...mapFacultyFromApi(saved) }
        : f
      ));
    } catch {
      setFaculty(prev => prev.map(f => f.id === id ? { ...f, ...merged } : f));
    }
    showToast("Faculty profile updated!");
  };

  const deleteFaculty = async (id) => {
    try { await apiClient.deleteFaculty(id); } catch {}
    setFaculty(prev => prev.filter(f => f.id !== id));
    showToast("Faculty profile removed.", "info");
  };

  // Gallery / Campus Highlights Actions (single shared backend record set)
  const addGalleryItem = async (galleryItem) => {
    const payload = {
      title: galleryItem.title,
      category: galleryItem.category,
      badge: galleryItem.badge || galleryItem.category,
      caption: galleryItem.caption || galleryItem.description || '',
      imageUrl: galleryItem.imageUrl || galleryItem.photoUrl,
      displayOrder: Number(galleryItem.displayOrder ?? gallery.length),
      active: galleryItem.active !== false
    };
    try {
      const saved = await apiClient.createGalleryItem(payload);
      const mapped = mapGalleryFromApi({ ...payload, ...saved });
      setGallery(prev => sortGalleryItems([mapped, ...prev]));
      setGalleryCategories(prev => mergeGalleryCategories(prev, [mapped.category]));
      showToast("Photo published to Campus Highlights and Photo Gallery!");
      return mapped;
    } catch {
      const mapped = mapGalleryFromApi({ ...payload, id: Date.now() });
      setGallery(prev => sortGalleryItems([mapped, ...prev]));
      setGalleryCategories(prev => mergeGalleryCategories(prev, [mapped.category]));
      showToast("Photo saved locally (backend unavailable)!", "info");
      return mapped;
    }
  };

  const updateGalleryItem = async (id, fields) => {
    const existing = gallery.find(g => g.id === id) || {};
    const merged = { ...existing, ...fields };
    const payload = {
      title: merged.title,
      category: merged.category,
      badge: merged.badge || merged.category,
      caption: merged.caption || merged.description || '',
      imageUrl: merged.imageUrl || merged.photoUrl,
      displayOrder: Number(merged.displayOrder ?? 0),
      active: merged.active !== false
    };
    try {
      const saved = await apiClient.updateGalleryItem(id, payload);
      const mapped = mapGalleryFromApi({ ...merged, ...payload, ...saved });
      setGallery(prev => sortGalleryItems(prev.map(g => g.id === id ? mapped : g)));
      setGalleryCategories(prev => mergeGalleryCategories(prev, [mapped.category]));
      showToast("Campus highlight / gallery photo updated!");
      return mapped;
    } catch {
      const mapped = mapGalleryFromApi({ ...merged, ...payload });
      setGallery(prev => sortGalleryItems(prev.map(g => g.id === id ? mapped : g)));
      setGalleryCategories(prev => mergeGalleryCategories(prev, [mapped.category]));
      showToast("Photo updated locally (backend unavailable).", "info");
      return mapped;
    }
  };

  const deleteGalleryItem = async (id) => {
    try { await apiClient.deleteGalleryItem(id); } catch {}
    setGallery(prev => prev.filter(g => g.id !== id));
    showToast("Photo removed from Campus Highlights and Photo Gallery.", "info");
  };

  // Compatibility aliases: Highlights and Gallery now share the same records.
  const highlights = gallery;
  const addHighlight = addGalleryItem;
  const updateHighlight = updateGalleryItem;
  const deleteHighlight = deleteGalleryItem;

  // Inquiries Actions
  const submitInquiry = async (inquiryData) => {
    try {
      const saved = await apiClient.submitInquiry(inquiryData);
      setInquiries(prev => [saved, ...prev]);
      showToast("Inquiry delivered to admission desk! We will contact you shortly.");
      return saved;
    } catch {
      const now = new Date();
      const submittedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const newInquiry = { ...inquiryData, id: Date.now(), status: "NEW", submittedAt };
      setInquiries(prev => [newInquiry, ...prev]);
      showToast("Inquiry saved locally!");
      return newInquiry;
    }
  };

  const updateInquiryStatus = async (id, status) => {
    try { await apiClient.updateInquiryStatus(id, status); } catch {}
    setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));
    showToast(`Inquiry marked as ${status}`);
  };

  // Settings Actions
  const updateSettings = async (newSettings) => {
    const payload = {};
    Object.entries(newSettings).forEach(([key, value]) => {
      if (typeof value === 'string') {
        payload[SETTING_TO_CONFIG[key] || key] = value;
      }
    });

    try {
      await Promise.all(
        Object.entries(payload).map(([configKey, configValue]) =>
          apiClient.saveConfiguration(configKey, configValue, `Site configuration: ${configKey}`)
        )
      );
      setSettings(prev => ({ ...prev, ...newSettings }));
      showToast("System configuration and site contacts saved!");
    } catch {
      setSettings(prev => ({ ...prev, ...newSettings }));
      showToast("Configuration saved locally (backend unavailable).", "info");
    }
  };

  // Hero Slides Actions (Item 1)
  const addHeroSlide = async (slide) => {
    try {
      const saved = await apiClient.createHeroSlide({
        tag: slide.tag,
        caption: slide.caption,
        bgImageUrl: slide.bgImage,
        displayOrder: heroSlides.length + 1,
        active: slide.isActive !== false
      });
      setHeroSlides(prev => [...prev, { ...slide, ...saved, bgImage: resolveAssetUrl(saved.bgImageUrl), isActive: saved.active !== false }]);
      showToast("Landing banner photo added!");
    } catch {
      setHeroSlides(prev => [...prev, { ...slide, id: Date.now(), order: heroSlides.length + 1, isActive: true }]);
      showToast("Landing banner photo saved locally!");
    }
  };

  const updateHeroSlide = async (id, fields) => {
    const existing = heroSlides.find(s => s.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateHeroSlide(id, {
        tag: merged.tag,
        caption: merged.caption,
        bgImageUrl: merged.bgImage || merged.bgImageUrl,
        displayOrder: merged.order ?? merged.displayOrder ?? 0,
        active: merged.isActive !== false
      });
      setHeroSlides(prev => prev.map(s => s.id === id
        ? { ...s, ...merged, ...saved, bgImage: resolveAssetUrl(saved.bgImageUrl), isActive: saved.active !== false }
        : s
      ));
    } catch {
      setHeroSlides(prev => prev.map(s => s.id === id ? { ...s, ...merged } : s));
    }
    showToast("Landing banner slide updated!");
  };

  const deleteHeroSlide = async (id) => {
    try { await apiClient.deleteHeroSlide(id); } catch {}
    setHeroSlides(prev => prev.filter(s => s.id !== id));
    showToast("Banner slide removed.", "info");
  };

  // Testimonials Actions
  const addTestimonial = async (t) => {
    try {
      const saved = await apiClient.createTestimonial({
        studentName: t.name || t.studentName,
        roleOrCategory: t.category || t.roleOrCategory || 'Student',
        program: t.programme || t.program || 'BBA',
        companyOrDesignation: t.designation || t.role || t.companyOrDesignation || '',
        batch: t.batch || '',
        rating: Number(t.rating ?? 5),
        videoUrl: t.videoUrl || '',
        quoteText: t.quote || t.quoteText,
        photoUrl: t.photoUrl,
        displayOrder: Number(t.displayOrder ?? 0),
        active: t.isActive !== false
      });
      setTestimonials(prev => [{ ...t, ...saved, ...mapTestimonialFromApi(saved) }, ...prev]);
      showToast("Testimonial added successfully!");
    } catch {
      setTestimonials(prev => [{ ...t, id: Date.now() }, ...prev]);
      showToast("Testimonial saved locally!");
    }
  };

  const updateTestimonial = async (id, fields) => {
    const existing = testimonials.find(t => t.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateTestimonial(id, {
        studentName: merged.name || merged.studentName,
        roleOrCategory: merged.category || merged.roleOrCategory || 'Student',
        program: merged.programme || merged.program || 'BBA',
        companyOrDesignation: merged.role || merged.companyOrDesignation || merged.designation || '',
        batch: merged.batch || '',
        rating: Number(merged.rating ?? 5),
        videoUrl: merged.videoUrl || '',
        quoteText: merged.quote || merged.quoteText,
        photoUrl: merged.photoUrl,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.isActive !== false
      });
      setTestimonials(prev => prev.map(t => t.id === id
        ? { ...t, ...merged, ...mapTestimonialFromApi(saved) }
        : t
      ));
    } catch {
      setTestimonials(prev => prev.map(t => t.id === id ? { ...t, ...merged } : t));
    }
    showToast("Testimonial updated!");
  };

  const deleteTestimonial = async (id) => {
    try { await apiClient.deleteTestimonial(id); } catch {}
    setTestimonials(prev => prev.filter(t => t.id !== id));
    showToast("Testimonial removed.", "info");
  };

  // Governance Actions (Board of Governors, Managing Committee, Advisory Council)
  const addGovByType = async (committeeType, item, setter, label) => {
    try {
      const saved = await apiClient.createGovernanceMember({
        committeeType,
        fullName: item.name || item.fullName,
        roleBadge: item.designation || item.roleBadge,
        subtitle: item.subtitle || '',
        description: item.description || '',
        photoUrl: item.photo || item.photoUrl || '',
        active: true
      });
      setter(prev => [...prev, { ...item, ...saved, name: saved.fullName, designation: saved.roleBadge, photo: resolveAssetUrl(saved.photoUrl) }]);
      showToast(`${label} added!`);
    } catch {
      setter(prev => [...prev, { ...item, id: Date.now() }]);
      showToast(`${label} saved locally!`);
    }
  };

  const updateGovByType = async (committeeType, id, fields, setter, label) => {
    const source = committeeType === 'board-of-governors'
      ? governors
      : committeeType === 'managing-committee'
        ? managingCommittee
        : advisoryCouncil;
    const existing = source.find(m => m.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateGovernanceMember(id, {
        committeeType,
        fullName: merged.name || merged.fullName,
        roleBadge: merged.designation || merged.roleBadge,
        subtitle: merged.subtitle || '',
        description: merged.description || '',
        photoUrl: merged.photo || merged.photoUrl || '',
        displayOrder: merged.displayOrder ?? 0,
        lead: merged.lead ?? false,
        active: merged.active ?? merged.isActive ?? true
      });
      setter(prev => prev.map(m => m.id === id
        ? { ...m, ...merged, ...saved, name: saved.fullName, designation: saved.roleBadge, photo: resolveAssetUrl(saved.photoUrl) }
        : m
      ));
    } catch {
      setter(prev => prev.map(m => m.id === id ? { ...m, ...merged } : m));
    }
    showToast(`${label} updated!`);
  };

  const deleteGovByType = async (id, setter, label) => {
    try { await apiClient.deleteGovernanceMember(id); } catch {}
    setter(prev => prev.filter(m => m.id !== id));
    showToast(`${label} removed.`, "info");
  };

  const addGovernor = (g) => addGovByType('board-of-governors', g, setGovernors, 'Governor profile');
  const updateGovernor = (id, fields) => updateGovByType('board-of-governors', id, fields, setGovernors, 'Governor profile');
  const deleteGovernor = (id) => deleteGovByType(id, setGovernors, 'Governor profile');

  const addCommitteeMember = (m) => addGovByType('managing-committee', m, setManagingCommittee, 'Managing Committee member');
  const updateCommitteeMember = (id, fields) => updateGovByType('managing-committee', id, fields, setManagingCommittee, 'Managing Committee member');
  const deleteCommitteeMember = (id) => deleteGovByType(id, setManagingCommittee, 'Committee member');

  const addAdvisoryMember = (a) => addGovByType('advisory-council', a, setAdvisoryCouncil, 'Advisory Council member');
  const updateAdvisoryMember = (id, fields) => updateGovByType('advisory-council', id, fields, setAdvisoryCouncil, 'Advisory Council member');
  const deleteAdvisoryMember = (id) => deleteGovByType(id, setAdvisoryCouncil, 'Advisory member');

  // Regulatory & Disclosures Actions (Approvals & Public Disclosure)
  const addApproval = async (a) => {
    try {
      const saved = await apiClient.createRegulatoryDoc({ docType: 'APPROVAL_AFFILIATION', title: a.title, category: a.category, refCode: a.refCode, issueDate: a.date, fileUrl: a.fileUrl, active: true });
      setApprovals(prev => [{ ...a, ...saved, date: saved.issueDate }, ...prev]);
      showToast("Regulatory approval document registered!");
    } catch {
      setApprovals(prev => [{ ...a, id: Date.now() }, ...prev]);
      showToast("Regulatory approval saved locally!");
    }
  };

  const updateApproval = async (id, fields) => {
    const existing = approvals.find(a => a.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateRegulatoryDoc(id, {
        docType: 'APPROVAL_AFFILIATION',
        title: merged.title,
        category: merged.category,
        refCode: merged.refCode,
        issueDate: merged.date || merged.issueDate,
        fileUrl: merged.fileUrl,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.active ?? merged.isActive ?? true
      });
      setApprovals(prev => prev.map(a => a.id === id
        ? { ...a, ...merged, ...saved, date: saved.issueDate, fileUrl: resolveAssetUrl(saved.fileUrl) }
        : a
      ));
    } catch {
      setApprovals(prev => prev.map(a => a.id === id ? { ...a, ...merged } : a));
    }
    showToast("Approval document updated!");
  };

  const deleteApproval = async (id) => {
    try { await apiClient.deleteRegulatoryDoc(id); } catch {}
    setApprovals(prev => prev.filter(a => a.id !== id));
    showToast("Approval document removed.", "info");
  };

  const addPublicDisclosure = async (p) => {
    try {
      const saved = await apiClient.createRegulatoryDoc({ docType: 'PUBLIC_DISCLOSURE', title: p.title, category: p.category || 'Mandatory Statutory Compliance', refCode: p.refCode, issueDate: p.date, fileUrl: p.fileUrl, active: true });
      setPublicDisclosures(prev => [...prev, { ...p, ...saved, date: saved.issueDate }]);
      showToast("Mandatory disclosure entry added!");
    } catch {
      setPublicDisclosures(prev => [...prev, { ...p, id: Date.now() }]);
      showToast("Mandatory disclosure saved locally!");
    }
  };

  const updatePublicDisclosure = async (id, fields) => {
    const existing = publicDisclosures.find(p => p.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateRegulatoryDoc(id, {
        docType: 'PUBLIC_DISCLOSURE',
        title: merged.title,
        category: merged.category || 'Mandatory Statutory Compliance',
        refCode: merged.refCode,
        issueDate: merged.date || merged.issueDate,
        fileUrl: merged.fileUrl,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.active ?? merged.isActive ?? true
      });
      setPublicDisclosures(prev => prev.map(p => p.id === id
        ? { ...p, ...merged, ...saved, date: saved.issueDate, fileUrl: resolveAssetUrl(saved.fileUrl) }
        : p
      ));
    } catch {
      setPublicDisclosures(prev => prev.map(p => p.id === id ? { ...p, ...merged } : p));
    }
    showToast("Mandatory disclosure updated!");
  };

  const deletePublicDisclosure = async (id) => {
    try { await apiClient.deleteRegulatoryDoc(id); } catch {}
    setPublicDisclosures(prev => prev.filter(p => p.id !== id));
    showToast("Disclosure entry removed.", "info");
  };

  // Social Initiatives Actions
  const addSocialInitiative = async (si) => {
    try {
      const saved = await apiClient.createSocialInitiative({ title: si.title, eventDate: si.date, photoUrl: si.photoUrl, description: si.description, active: true });
      setSocialInitiatives(prev => [{ ...si, ...saved, date: saved.eventDate }, ...prev]);
      showToast("Social initiative event recorded!");
    } catch {
      setSocialInitiatives(prev => [{ ...si, id: Date.now() }, ...prev]);
      showToast("Social initiative saved locally!");
    }
  };

  const updateSocialInitiative = async (id, fields) => {
    const existing = socialInitiatives.find(s => s.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateSocialInitiative(id, {
        title: merged.title,
        eventDate: merged.date || merged.eventDate,
        photoUrl: merged.photoUrl,
        description: merged.description,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.active ?? merged.isActive ?? true
      });
      setSocialInitiatives(prev => prev.map(s => s.id === id
        ? { ...s, ...merged, ...saved, date: saved.eventDate, photoUrl: resolveAssetUrl(saved.photoUrl) }
        : s
      ));
    } catch {
      setSocialInitiatives(prev => prev.map(s => s.id === id ? { ...s, ...merged } : s));
    }
    showToast("Social initiative updated!");
  };

  const deleteSocialInitiative = async (id) => {
    try { await apiClient.deleteSocialInitiative(id); } catch {}
    setSocialInitiatives(prev => prev.filter(s => s.id !== id));
    showToast("Social initiative removed.", "info");
  };

  // Official Downloads Actions
  const updateDownloadAsset = (key, data) => {
    setDownloadAssets(prev => ({
      ...prev,
      [key]: { ...prev[key], ...data, lastUpdated: new Date().toISOString().split('T')[0] }
    }));
    showToast(`Official ${key} asset updated!`);
  };

  // Scholarships Actions
  const addScholarship = async (sc) => {
    try {
      const saved = await apiClient.createScholarship({
        schemeName: sc.schemeName,
        category: sc.category,
        percentage: sc.percentage,
        maxBenefit: sc.maxBenefit,
        eligibility: sc.eligibility,
        requiredDocs: sc.requiredDocs,
        description: sc.description,
        displayOrder: sc.displayOrder ?? 0,
        active: sc.isActive !== false
      });
      setScholarships(prev => [...prev, { ...sc, ...saved, isActive: saved.active !== false }]);
      showToast("Scholarship scheme created!");
    } catch {
      setScholarships(prev => [...prev, { ...sc, id: Date.now(), isActive: true }]);
      showToast("Scholarship scheme saved locally!");
    }
  };

  const updateScholarship = async (id, fields) => {
    const existing = scholarships.find(s => s.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateScholarship(id, {
        schemeName: merged.schemeName,
        category: merged.category,
        percentage: merged.percentage,
        maxBenefit: merged.maxBenefit,
        eligibility: merged.eligibility,
        requiredDocs: merged.requiredDocs,
        description: merged.description,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.isActive !== false
      });
      setScholarships(prev => prev.map(s => s.id === id
        ? { ...s, ...merged, ...saved, isActive: saved.active !== false }
        : s
      ));
    } catch {
      setScholarships(prev => prev.map(s => s.id === id ? { ...s, ...merged } : s));
    }
    showToast("Scholarship scheme updated!");
  };

  const deleteScholarship = async (id) => {
    try { await apiClient.deleteScholarship(id); } catch {}
    setScholarships(prev => prev.filter(s => s.id !== id));
    showToast("Scholarship scheme removed.", "info");
  };

  // Course Subjects & Curriculum Update
  const updateCourseSemesterSubjects = async (courseId, semesterNumber, newSubjects) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    const existingSemesters = course.semesters || [];
    const semIdx = existingSemesters.findIndex(s => s.sem === semesterNumber);
    let updatedSemesters;
    if (semIdx >= 0) {
      updatedSemesters = existingSemesters.map(s => s.sem === semesterNumber ? { ...s, subjects: newSubjects } : s);
    } else {
      updatedSemesters = [...existingSemesters, { sem: semesterNumber, subjects: newSubjects }]
        .sort((a, b) => a.sem - b.sem);
    }
    await updateCourse(courseId, { ...course, semesters: updatedSemesters });
    showToast(`Curriculum subjects for Semester ${semesterNumber} updated!`);
  };

  // Principal's Desk Actions
  const updatePrincipalDesk = async (fields) => {
    const merged = { ...(principalDesk || {}), ...fields };
    try {
      if (principalDesk?.id) {
        const saved = await apiClient.updatePrincipalDesk(principalDesk.id, {
          badgeText: merged.badgeText,
          headline: merged.headline,
          photoUrl: merged.photoUrl,
          quote: merged.quote,
          bodyContent: merged.bodyContent,
          active: merged.active !== false
        });
        setPrincipalDesk(prev => ({ ...prev, ...merged, ...saved, photoUrl: resolveAssetUrl(saved.photoUrl) }));
        showToast("Principal's Desk updated!");
        return;
      }
      const saved = await apiClient.createPrincipalDesk({
        badgeText: merged.badgeText,
        headline: merged.headline,
        photoUrl: merged.photoUrl,
        quote: merged.quote,
        bodyContent: merged.bodyContent,
        active: merged.active !== false
      });
      setPrincipalDesk({ ...merged, ...saved, photoUrl: resolveAssetUrl(saved.photoUrl) });
      showToast("Principal's Desk saved!");
      return;
    } catch {}
    setPrincipalDesk(prev => ({ ...prev, ...merged }));
    showToast("Principal's Desk updated!");
  };

  // Facilities Actions
  const addFacilityItem = async (item) => {
    try {
      const saved = await apiClient.createFacility({
        ...item,
        photoUrl: item.photoUrl || '',
        active: item.active ?? item.isActive ?? true
      });
      setFacilityItems(prev => [...prev, { ...saved, photoUrl: resolveAssetUrl(saved.photoUrl) }]);
      showToast("Facility item added!");
    } catch {
      setFacilityItems(prev => [...prev, { ...item, id: Date.now() }]);
      showToast("Facility item saved locally!");
    }
  };

  const updateFacilityItem = async (id, fields) => {
    const existing = facilityItems.find(f => f.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateFacility(id, {
        sectionType: merged.sectionType,
        title: merged.title,
        badge: merged.badge,
        description: merged.description,
        statValue: merged.statValue,
        statLabel: merged.statLabel,
        photoUrl: merged.photoUrl,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.active ?? merged.isActive ?? true
      });
      setFacilityItems(prev => prev.map(f => f.id === id
        ? { ...f, ...merged, ...saved, photoUrl: resolveAssetUrl(saved.photoUrl) }
        : f
      ));
    } catch {
      setFacilityItems(prev => prev.map(f => f.id === id ? { ...f, ...merged } : f));
    }
    showToast("Facility item updated!");
  };

  const deleteFacilityItem = async (id) => {
    try { await apiClient.deleteFacility(id); } catch {}
    setFacilityItems(prev => prev.filter(f => f.id !== id));
    showToast("Facility item removed.", "info");
  };

  // Campus Updates Actions
  const addCampusUpdate = async (item) => {
    try {
      const saved = await apiClient.createCampusUpdate({
        ...item,
        highlightsJson: item.highlights ? JSON.stringify(item.highlights) : item.highlightsJson,
        active: item.active ?? item.isActive ?? true
      });
      setCampusUpdates(prev => [{ ...item, ...saved, photoUrl: resolveAssetUrl(saved.photoUrl) }, ...prev]);
      showToast("Campus update published!");
    } catch {
      setCampusUpdates(prev => [{ ...item, id: Date.now() }, ...prev]);
      showToast("Campus update saved locally!");
    }
  };

  const updateCampusUpdate = async (id, fields) => {
    const existing = campusUpdates.find(u => u.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateCampusUpdate(id, {
        updateType: merged.updateType,
        title: merged.title,
        category: merged.category,
        subtitle: merged.subtitle,
        description: merged.description,
        eventDate: merged.eventDate || merged.date,
        photoUrl: merged.photoUrl,
        highlightsJson: merged.highlights ? JSON.stringify(merged.highlights) : merged.highlightsJson,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.active ?? merged.isActive ?? true
      });
      setCampusUpdates(prev => prev.map(u => u.id === id
        ? { ...u, ...merged, ...saved, photoUrl: resolveAssetUrl(saved.photoUrl) }
        : u
      ));
    } catch {
      setCampusUpdates(prev => prev.map(u => u.id === id ? { ...u, ...merged } : u));
    }
    showToast("Campus update modified!");
  };

  const deleteCampusUpdate = async (id) => {
    try { await apiClient.deleteCampusUpdate(id); } catch {}
    setCampusUpdates(prev => prev.filter(u => u.id !== id));
    showToast("Campus update removed.", "info");
  };

  // University Weblinks Actions
  const addWeblink = async (link) => {
    try {
      const saved = await apiClient.createWeblink({
        ...link,
        active: link.active ?? link.isActive ?? true
      });
      setWeblinks(prev => [...prev, saved]);
      showToast("University weblink added!");
    } catch {
      setWeblinks(prev => [...prev, { ...link, id: Date.now() }]);
      showToast("University weblink saved locally!");
    }
  };

  const updateWeblink = async (id, fields) => {
    const existing = weblinks.find(w => w.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateWeblink(id, {
        title: merged.title,
        url: merged.url,
        badge: merged.badge,
        description: merged.description,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.active ?? merged.isActive ?? true
      });
      setWeblinks(prev => prev.map(w => w.id === id ? { ...w, ...merged, ...saved } : w));
    } catch {
      setWeblinks(prev => prev.map(w => w.id === id ? { ...w, ...merged } : w));
    }
    showToast("University weblink updated!");
  };

  const deleteWeblink = async (id) => {
    try { await apiClient.deleteWeblink(id); } catch {}
    setWeblinks(prev => prev.filter(w => w.id !== id));
    showToast("University weblink removed.", "info");
  };

  // Fee Particulars Actions
  const addFeeParticular = async (fee) => {
    try {
      const saved = await apiClient.createFeeParticular({
        ...fee,
        active: fee.active ?? fee.isActive ?? true
      });
      setFeeParticulars(prev => [...prev, saved]);
      showToast("Fee particular added!");
    } catch {
      setFeeParticulars(prev => [...prev, { ...fee, id: Date.now() }]);
      showToast("Fee particular saved locally!");
    }
  };

  const updateFeeParticular = async (id, fields) => {
    const existing = feeParticulars.find(f => f.id === id) || {};
    const merged = { ...existing, ...fields };
    try {
      const saved = await apiClient.updateFeeParticular(id, {
        itemNo: merged.itemNo,
        particularName: merged.particularName,
        amount: merged.amount,
        categoryLabel: merged.categoryLabel,
        displayOrder: merged.displayOrder ?? 0,
        active: merged.active ?? merged.isActive ?? true
      });
      setFeeParticulars(prev => prev.map(f => f.id === id ? { ...f, ...merged, ...saved } : f));
    } catch {
      setFeeParticulars(prev => prev.map(f => f.id === id ? { ...f, ...merged } : f));
    }
    showToast("Fee particular updated!");
  };

  const deleteFeeParticular = async (id) => {
    try { await apiClient.deleteFeeParticular(id); } catch {}
    setFeeParticulars(prev => prev.filter(f => f.id !== id));
    showToast("Fee particular removed.", "info");
  };

  // Rehydrate from backend database state
  const resetToFactoryDefaults = async () => {
    localStorage.removeItem('iifccms_settings');
    showToast('Refreshing live data from database...', 'info');
    await Promise.resolve();
    window.location.reload();
  };

  return (
    <AppContext.Provider value={{
      settings,
      courses,
      notices,
      applications,
      faculty,
      gallery,
      galleryCategories,
      inquiries,
      heroSlides,
      highlights,
      testimonials,
      governors,
      managingCommittee,
      advisoryCouncil,
      approvals,
      publicDisclosures,
      socialInitiatives,
      downloadAssets,
      scholarships,
      principalDesk,
      facilityItems,
      campusUpdates,
      weblinks,
      feeParticulars,
      dashboardStats,
      updatePrincipalDesk,
      addFacilityItem,
      updateFacilityItem,
      deleteFacilityItem,
      addCampusUpdate,
      updateCampusUpdate,
      deleteCampusUpdate,
      addWeblink,
      updateWeblink,
      deleteWeblink,
      addFeeParticular,
      updateFeeParticular,
      deleteFeeParticular,
      addHeroSlide,
      updateHeroSlide,
      deleteHeroSlide,
      addHighlight,
      updateHighlight,
      deleteHighlight,
      addGalleryItem,
      updateGalleryItem,
      deleteGalleryItem,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addGovernor,
      updateGovernor,
      deleteGovernor,
      addCommitteeMember,
      updateCommitteeMember,
      deleteCommitteeMember,
      addAdvisoryMember,
      updateAdvisoryMember,
      deleteAdvisoryMember,
      addApproval,
      updateApproval,
      deleteApproval,
      addPublicDisclosure,
      updatePublicDisclosure,
      deletePublicDisclosure,
      addSocialInitiative,
      updateSocialInitiative,
      deleteSocialInitiative,
      updateDownloadAsset,
      addScholarship,
      updateScholarship,
      deleteScholarship,
      updateCourseSemesterSubjects,
      toastMessage,
      showToast,
      addNotice,
      updateNotice,
      deleteNotice,
      toggleNoticePin,
      updateCourse,
      createCourse,
      deleteCourse,
      toggleCourseAdmission,
      submitApplication,
      updateApplicationStatus,
      deleteApplication,
      uploadFile,
      refreshAdminData,
      addFaculty,
      updateFaculty,
      deleteFaculty,
      submitInquiry,
      updateInquiryStatus,
      updateSettings,
      resetToFactoryDefaults,
      fontSizeIndex,
      increaseFontSize,
      resetFontSize,
      decreaseFontSize
    }}>
      {children}
      {toastMessage && (
        <div className={`global-toast-notification ${toastMessage.type}`}>
          <span>{toastMessage.message}</span>
          <button onClick={() => setToastMessage(null)}>&times;</button>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
