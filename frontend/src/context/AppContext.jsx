import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_SETTINGS,
  INITIAL_COURSES,
  INITIAL_NOTICES,
  INITIAL_APPLICATIONS,
  INITIAL_FACULTY,
  INITIAL_GALLERY,
  INITIAL_INQUIRIES,
  INITIAL_HERO_SLIDES,
  INITIAL_HIGHLIGHTS,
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

const AppContext = createContext();

export function AppProvider({ children }) {
  // 1. Settings State
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('iifccms_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  // 2. Courses State
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('iifccms_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  // 3. Notices State
  const [notices, setNotices] = useState(() => {
    const saved = localStorage.getItem('iifccms_notices');
    return saved ? JSON.parse(saved) : INITIAL_NOTICES;
  });

  // 4. Applications State
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('iifccms_applications');
    return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
  });

  // 5. Faculty State
  const [faculty, setFaculty] = useState(() => {
    const saved = localStorage.getItem('iifccms_faculty');
    return saved ? JSON.parse(saved) : INITIAL_FACULTY;
  });

  // 6. Gallery State
  const [gallery, setGallery] = useState(() => {
    const saved = localStorage.getItem('iifccms_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  // 7. Inquiries State
  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('iifccms_inquiries');
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  });

  // 8. Hero Slides State (Item 1)
  const [heroSlides, setHeroSlides] = useState(() => {
    const saved = localStorage.getItem('iifccms_hero_slides');
    return saved ? JSON.parse(saved) : INITIAL_HERO_SLIDES;
  });

  // 9. Campus Highlights State (Item 4)
  const [highlights, setHighlights] = useState(() => {
    const saved = localStorage.getItem('iifccms_highlights');
    return saved ? JSON.parse(saved) : INITIAL_HIGHLIGHTS;
  });

  // 10. Testimonials State (Item 6)
  const [testimonials, setTestimonials] = useState(() => {
    const saved = localStorage.getItem('iifccms_testimonials');
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  // 11. Board of Governors (Item 7)
  const [governors, setGovernors] = useState(() => {
    const saved = localStorage.getItem('iifccms_governors');
    return saved ? JSON.parse(saved) : INITIAL_GOVERNORS;
  });

  // 12. Managing Committee (Item 8)
  const [managingCommittee, setManagingCommittee] = useState(() => {
    const saved = localStorage.getItem('iifccms_managing_committee');
    return saved ? JSON.parse(saved) : INITIAL_MANAGING_COMMITTEE;
  });

  // 13. Advisory Council (Item 9)
  const [advisoryCouncil, setAdvisoryCouncil] = useState(() => {
    try {
      const saved = localStorage.getItem('iifccms_advisory_council');
      if (saved) {
        const parsed = JSON.parse(saved);
        const hasLegacyDefault = Array.isArray(parsed) && parsed.some(m => m.name === "Dr. B. L. Maheshwari");
        if (!hasLegacyDefault && Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to INITIAL_ADVISORY_COUNCIL
    }
    return INITIAL_ADVISORY_COUNCIL;
  });

  // 14. Approvals & Affiliations (Item 10)
  const [approvals, setApprovals] = useState(() => {
    const saved = localStorage.getItem('iifccms_approvals');
    return saved ? JSON.parse(saved) : INITIAL_APPROVALS;
  });

  // 15. Public Disclosures (Item 11)
  const [publicDisclosures, setPublicDisclosures] = useState(() => {
    const saved = localStorage.getItem('iifccms_public_disclosures');
    return saved ? JSON.parse(saved) : INITIAL_PUBLIC_DISCLOSURES;
  });

  // 16. Social Initiatives (Item 12)
  const [socialInitiatives, setSocialInitiatives] = useState(() => {
    const saved = localStorage.getItem('iifccms_social_initiatives');
    return saved ? JSON.parse(saved) : INITIAL_SOCIAL_INITIATIVES;
  });

  // 17. Downloadable Assets (Items 14, 15, 16)
  const [downloadAssets, setDownloadAssets] = useState(() => {
    const saved = localStorage.getItem('iifccms_download_assets');
    return saved ? JSON.parse(saved) : INITIAL_DOWNLOAD_ASSETS;
  });

  // 18. Scholarships (Item 18)
  const [scholarships, setScholarships] = useState(() => {
    const saved = localStorage.getItem('iifccms_scholarships');
    return saved ? JSON.parse(saved) : INITIAL_SCHOLARSHIPS;
  });

  // 19. Principal's Desk (Item 4)
  const [principalDesk, setPrincipalDesk] = useState(() => {
    const saved = localStorage.getItem('iifccms_principal_desk');
    return saved ? JSON.parse(saved) : {
      badgeText: "PRINCIPAL & PROFESSOR",
      headline: "Principal's Desk",
      photoUrl: "",
      quote: "Welcome to IIF College of Commerce and Management Studies (IIF CCMS), Greater Noida. Our institution stands on the bedrock of academic integrity, intellectual curiosity, and professional readiness.",
      bodyContent: "Affiliated to Chaudhary Charan Singh University, Meerut (accredited NAAC A++), our programs in Commerce, Management, and Arts are structured to equip students with both theoretical depth and functional expertise.\n\nUnder the visionary guidelines of the National Education Policy (NEP 2020), we emphasize interdisciplinary learning, continuous internal assessment, research exposure, and active personality development.",
      active: true
    };
  });

  // 20. Facilities: Smart Classrooms, Library, Computer Centre (Items 11, 12, 13)
  const [facilityItems, setFacilityItems] = useState(() => {
    const saved = localStorage.getItem('iifccms_facility_items');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        sectionType: "CLASSROOM",
        title: "Digital Smart Lecterns & AV Recording",
        badge: "LEARNING SPACES",
        description: "Equipped with interactive pen displays, sound reinforcement systems, and lecture capture for hybrid learning.",
        statValue: "",
        statLabel: "",
        photoUrl: "",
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
        photoUrl: "",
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
        photoUrl: "",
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
        photoUrl: "",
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
        photoUrl: "",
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
        photoUrl: "",
        active: true
      }
    ];
  });

  // 21. Campus Updates: Conference, Student Activities, Media Presence (Items 16, 17, 18)
  const [campusUpdates, setCampusUpdates] = useState(() => {
    const saved = localStorage.getItem('iifccms_campus_updates');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        updateType: "CONFERENCE",
        title: "International Research Conference on Financial Sector Reforms & Sustainable Growth",
        category: "ACADEMIC SUMMITS",
        subtitle: "250+ delegates from 18 countries including RBI, World Bank, IIMs, and IITs",
        description: "Presentation of 86 peer-reviewed technical research papers in financial engineering and green finance, plus special issue publication in Finance India.",
        eventDate: "2026-03-15",
        photoUrl: "",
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
        photoUrl: "",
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
        photoUrl: "",
        active: true
      }
    ];
  });

  // 22. CCS University Weblinks (Item 20)
  const [weblinks, setWeblinks] = useState(() => {
    const saved = localStorage.getItem('iifccms_weblinks');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "CCSU Official Webpage", url: "https://www.ccsuniversity.ac.in/", badge: "Main University Desk", description: "Central statutory web portal of Chaudhary Charan Singh University, Meerut.", active: true },
      { id: 2, title: "CCSU Admission Weblink", url: "https://ccsuadmission.in/", badge: "Admissions & Registration", description: "University enrollment portal for undergraduate and postgraduate registrations.", active: true },
      { id: 3, title: "CCSU Exam Form Portal", url: "https://ccsuniversityweb.in/ExamForm/ExamFormLinks.aspx", badge: "Examinations", description: "Direct portal for semester examination form submission.", active: true },
      { id: 4, title: "University Result Portal", url: "https://result.ccsuniversity.ac.in/", badge: "Results & Grade Cards", description: "Direct verification of official semester exam results, marks sheets, and transcripts.", active: true },
      { id: 5, title: "UGC NEP 2020 Portal", url: "https://education-policy.ccsuniversity.ac.in/ccsuniversity.ac.in/ccsu/education-policy.html", badge: "NEP Curricula & Syllabi", description: "National Education Policy guidelines, ordinances, credit structures, and semester syllabi.", active: true }
    ];
  });

  // 23. Institutional Fee Particulars (Item 10)
  const [feeParticulars, setFeeParticulars] = useState(() => {
    const saved = localStorage.getItem('iifccms_fee_particulars');
    return saved ? JSON.parse(saved) : [
      { id: 1, itemNo: 1, particularName: "Application Form Fee", amount: 1000, categoryLabel: "At IIF & CCSU Portal as applicable", active: true },
      { id: 2, itemNo: 2, particularName: "Admission Fee", amount: 5000, categoryLabel: "Non-Refundable", active: true },
      { id: 3, itemNo: 3, particularName: "Security Deposit", amount: 10000, categoryLabel: "Refundable", active: true },
      { id: 4, itemNo: 4, particularName: "Alumni Fee", amount: 10000, categoryLabel: "One Time", active: true }
    ];
  });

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

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('iifccms_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('iifccms_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('iifccms_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('iifccms_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('iifccms_faculty', JSON.stringify(faculty));
  }, [faculty]);

  useEffect(() => {
    localStorage.setItem('iifccms_gallery', JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem('iifccms_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('iifccms_hero_slides', JSON.stringify(heroSlides));
  }, [heroSlides]);

  useEffect(() => {
    localStorage.setItem('iifccms_highlights', JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem('iifccms_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('iifccms_governors', JSON.stringify(governors));
  }, [governors]);

  useEffect(() => {
    localStorage.setItem('iifccms_managing_committee', JSON.stringify(managingCommittee));
  }, [managingCommittee]);

  useEffect(() => {
    localStorage.setItem('iifccms_advisory_council', JSON.stringify(advisoryCouncil));
  }, [advisoryCouncil]);

  useEffect(() => {
    localStorage.setItem('iifccms_approvals', JSON.stringify(approvals));
  }, [approvals]);

  useEffect(() => {
    localStorage.setItem('iifccms_public_disclosures', JSON.stringify(publicDisclosures));
  }, [publicDisclosures]);

  useEffect(() => {
    localStorage.setItem('iifccms_social_initiatives', JSON.stringify(socialInitiatives));
  }, [socialInitiatives]);

  useEffect(() => {
    localStorage.setItem('iifccms_download_assets', JSON.stringify(downloadAssets));
  }, [downloadAssets]);

  useEffect(() => {
    localStorage.setItem('iifccms_scholarships', JSON.stringify(scholarships));
  }, [scholarships]);

  useEffect(() => {
    localStorage.setItem('iifccms_principal_desk', JSON.stringify(principalDesk));
  }, [principalDesk]);

  useEffect(() => {
    localStorage.setItem('iifccms_facility_items', JSON.stringify(facilityItems));
  }, [facilityItems]);

  useEffect(() => {
    localStorage.setItem('iifccms_campus_updates', JSON.stringify(campusUpdates));
  }, [campusUpdates]);

  useEffect(() => {
    localStorage.setItem('iifccms_weblinks', JSON.stringify(weblinks));
  }, [weblinks]);

  useEffect(() => {
    localStorage.setItem('iifccms_fee_particulars', JSON.stringify(feeParticulars));
  }, [feeParticulars]);

  // Notice Actions
  const addNotice = async (newNotice) => {
    const notice = {
      ...newNotice,
      id: Date.now(),
      slug: newNotice.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      publishDate: newNotice.publishDate || new Date().toISOString().split('T')[0],
      isActive: true
    };
    setNotices(prev => [notice, ...prev]);
    showToast("Notice circular successfully published to Public Board!");
    return notice;
  };

  const updateNotice = async (id, updatedFields) => {
    setNotices(prev => prev.map(n => n.id === id ? { ...n, ...updatedFields } : n));
    showToast("Notice updated successfully!");
  };

  const deleteNotice = async (id) => {
    setNotices(prev => prev.filter(n => n.id !== id));
    showToast("Notice circular removed from system.", "info");
  };

  const toggleNoticePin = (id) => {
    setNotices(prev => prev.map(n => {
      if (n.id === id) {
        return { ...n, isPinned: !n.isPinned };
      }
      return n;
    }));
    showToast("Notice priority pinned status toggled!");
  };

  // Course Actions
  const updateCourse = async (id, updatedFields) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));
    showToast("Course details and fee structure updated!");
  };

  const toggleCourseAdmission = async (id) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, isAdmissionsOpen: !c.isAdmissionsOpen } : c));
    showToast("Course admission status updated!");
  };

  // Admission Actions
  const submitApplication = async (formData) => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newAppId = `IIFCCMS-2026-${randomSuffix}`;
    const now = new Date();
    const submittedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newApp = {
      ...formData,
      id: Date.now(),
      applicationId: newAppId,
      status: "SUBMITTED",
      counselorNotes: "Application submitted online by candidate. Initial documents attached.",
      submittedAt
    };

    setApplications(prev => [newApp, ...prev]);
    showToast(`Application successfully registered! ID: ${newAppId}`);
    return newApp;
  };

  const updateApplicationStatus = async (id, newStatus, counselorNotes) => {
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

  // Faculty Actions
  const addFaculty = async (facultyMember) => {
    const item = {
      ...facultyMember,
      id: Date.now()
    };
    setFaculty(prev => [item, ...prev]);
    showToast("Faculty profile added to public directory!");
  };

  const updateFaculty = async (id, fields) => {
    setFaculty(prev => prev.map(f => f.id === id ? { ...f, ...fields } : f));
    showToast("Faculty profile updated!");
  };

  const deleteFaculty = async (id) => {
    setFaculty(prev => prev.filter(f => f.id !== id));
    showToast("Faculty profile removed.", "info");
  };

  // Gallery Actions
  const addGalleryItem = (galleryItem) => {
    const item = {
      ...galleryItem,
      id: Date.now()
    };
    setGallery(prev => [item, ...prev]);
    showToast("Campus media image added to gallery!");
  };

  const updateGalleryItem = (id, fields) => {
    setGallery(prev => prev.map(g => g.id === id ? { ...g, ...fields } : g));
    showToast("Campus media image updated!");
  };

  const deleteGalleryItem = (id) => {
    setGallery(prev => prev.filter(g => g.id !== id));
    showToast("Media photo removed from gallery.", "info");
  };

  // Inquiries Actions
  const submitInquiry = async (inquiryData) => {
    const now = new Date();
    const submittedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newInquiry = {
      ...inquiryData,
      id: Date.now(),
      status: "NEW",
      submittedAt
    };
    setInquiries(prev => [newInquiry, ...prev]);
    showToast("Inquiry delivered to admission desk! We will contact you shortly.");
    return newInquiry;
  };

  const updateInquiryStatus = async (id, status) => {
    setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));
    showToast(`Inquiry marked as ${status}`);
  };

  // Settings Actions
  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    showToast("System configuration and site contacts saved!");
  };

  // Hero Slides Actions (Item 1)
  const addHeroSlide = (slide) => {
    const item = { ...slide, id: Date.now(), order: heroSlides.length + 1, isActive: true };
    setHeroSlides(prev => [...prev, item]);
    showToast("Landing banner photo added!");
  };

  const updateHeroSlide = (id, fields) => {
    setHeroSlides(prev => prev.map(s => s.id === id ? { ...s, ...fields } : s));
    showToast("Landing banner slide updated!");
  };

  const deleteHeroSlide = (id) => {
    setHeroSlides(prev => prev.filter(s => s.id !== id));
    showToast("Banner slide removed.", "info");
  };

  // Highlights Actions (Item 4)
  const addHighlight = (hl) => {
    const item = { ...hl, id: Date.now() };
    setHighlights(prev => [item, ...prev]);
    showToast("Campus highlight added!");
  };

  const updateHighlight = (id, fields) => {
    setHighlights(prev => prev.map(h => h.id === id ? { ...h, ...fields } : h));
    showToast("Campus highlight updated!");
  };

  const deleteHighlight = (id) => {
    setHighlights(prev => prev.filter(h => h.id !== id));
    showToast("Highlight removed.", "info");
  };

  // Testimonials Actions (Item 6)
  const addTestimonial = async (t) => {
    const item = { ...t, id: Date.now() };
    setTestimonials(prev => [item, ...prev]);
    showToast("Testimonial added successfully!");
  };

  const updateTestimonial = (id, fields) => {
    setTestimonials(prev => prev.map(t => t.id === id ? { ...t, ...fields } : t));
    showToast("Testimonial updated!");
  };

  const deleteTestimonial = async (id) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
    showToast("Testimonial removed.", "info");
  };

  // Governance Actions (Items 7, 8, 9)
  const addGovernor = async (g) => {
    const item = { ...g, id: Date.now() };
    setGovernors(prev => [...prev, item]);
    showToast("Governor profile added!");
  };

  const updateGovernor = async (id, fields) => {
    setGovernors(prev => prev.map(g => g.id === id ? { ...g, ...fields } : g));
    showToast("Governor profile updated!");
  };

  const deleteGovernor = async (id) => {
    setGovernors(prev => prev.filter(g => g.id !== id));
    showToast("Governor profile removed.", "info");
  };

  const addCommitteeMember = async (m) => {
    const item = { ...m, id: Date.now() };
    setManagingCommittee(prev => [...prev, item]);
    showToast("Managing Committee member added!");
  };

  const updateCommitteeMember = async (id, fields) => {
    setManagingCommittee(prev => prev.map(m => m.id === id ? { ...m, ...fields } : m));
    showToast("Managing Committee member updated!");
  };

  const deleteCommitteeMember = async (id) => {
    setManagingCommittee(prev => prev.filter(m => m.id !== id));
    showToast("Committee member removed.", "info");
  };

  const addAdvisoryMember = async (a) => {
    const item = { ...a, id: Date.now() };
    setAdvisoryCouncil(prev => [...prev, item]);
    showToast("Advisory Council member added!");
  };

  const updateAdvisoryMember = async (id, fields) => {
    setAdvisoryCouncil(prev => prev.map(a => a.id === id ? { ...a, ...fields } : a));
    showToast("Advisory Council member updated!");
  };

  const deleteAdvisoryMember = async (id) => {
    setAdvisoryCouncil(prev => prev.filter(a => a.id !== id));
    showToast("Advisory member removed.", "info");
  };

  // Regulatory & Disclosures Actions (Items 10, 11)
  const addApproval = (a) => {
    const item = { ...a, id: Date.now() };
    setApprovals(prev => [item, ...prev]);
    showToast("Regulatory approval document registered!");
  };

  const updateApproval = (id, fields) => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, ...fields } : a));
    showToast("Approval document updated!");
  };

  const deleteApproval = (id) => {
    setApprovals(prev => prev.filter(a => a.id !== id));
    showToast("Approval document removed.", "info");
  };

  const addPublicDisclosure = (p) => {
    const item = { ...p, id: Date.now() };
    setPublicDisclosures(prev => [...prev, item]);
    showToast("Mandatory disclosure entry added!");
  };

  const updatePublicDisclosure = (id, fields) => {
    setPublicDisclosures(prev => prev.map(p => p.id === id ? { ...p, ...fields } : p));
    showToast("Mandatory disclosure updated!");
  };

  const deletePublicDisclosure = (id) => {
    setPublicDisclosures(prev => prev.filter(p => p.id !== id));
    showToast("Disclosure entry removed.", "info");
  };

  // Social Initiatives Actions (Item 12)
  const addSocialInitiative = (si) => {
    const item = { ...si, id: Date.now() };
    setSocialInitiatives(prev => [item, ...prev]);
    showToast("Social initiative event recorded!");
  };

  const updateSocialInitiative = (id, fields) => {
    setSocialInitiatives(prev => prev.map(s => s.id === id ? { ...s, ...fields } : s));
    showToast("Social initiative updated!");
  };

  const deleteSocialInitiative = (id) => {
    setSocialInitiatives(prev => prev.filter(s => s.id !== id));
    showToast("Social initiative removed.", "info");
  };

  // Official Downloads Actions (Items 14, 15, 16)
  const updateDownloadAsset = (key, data) => {
    setDownloadAssets(prev => ({
      ...prev,
      [key]: { ...prev[key], ...data, lastUpdated: new Date().toISOString().split('T')[0] }
    }));
    showToast(`Official ${key} asset updated!`);
  };

  // Scholarships Actions (Item 18)
  const addScholarship = (sc) => {
    const item = { ...sc, id: Date.now(), isActive: true };
    setScholarships(prev => [...prev, item]);
    showToast("Scholarship scheme created!");
  };

  const updateScholarship = (id, fields) => {
    setScholarships(prev => prev.map(s => s.id === id ? { ...s, ...fields } : s));
    showToast("Scholarship scheme updated!");
  };

  const deleteScholarship = (id) => {
    setScholarships(prev => prev.filter(s => s.id !== id));
    showToast("Scholarship scheme removed.", "info");
  };

  // Course Subjects & Curriculum Update (Item 13)
  const updateCourseSemesterSubjects = (courseId, semesterNumber, newSubjects) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        const existingSemesters = c.semesters || [];
        const semIdx = existingSemesters.findIndex(s => s.sem === semesterNumber);
        let updatedSemesters;
        if (semIdx >= 0) {
          updatedSemesters = existingSemesters.map(s => s.sem === semesterNumber ? { ...s, subjects: newSubjects } : s);
        } else {
          updatedSemesters = [...existingSemesters, { sem: semesterNumber, subjects: newSubjects }];
        }
        return { ...c, semesters: updatedSemesters };
      }
      return c;
    }));
    showToast(`Curriculum subjects for Semester ${semesterNumber} updated!`);
  };

  // Principal's Desk Actions (Item 4)
  const updatePrincipalDesk = (fields) => {
    setPrincipalDesk(prev => ({ ...prev, ...fields }));
    showToast("Principal's Desk updated!");
  };

  // Facilities Actions (Items 11, 12, 13: Classrooms, Library, Computer Centre)
  const addFacilityItem = (item) => {
    setFacilityItems(prev => [...prev, { ...item, id: Date.now() }]);
    showToast("Facility item added!");
  };

  const updateFacilityItem = (id, fields) => {
    setFacilityItems(prev => prev.map(f => f.id === id ? { ...f, ...fields } : f));
    showToast("Facility item updated!");
  };

  const deleteFacilityItem = (id) => {
    setFacilityItems(prev => prev.filter(f => f.id !== id));
    showToast("Facility item removed.", "info");
  };

  // Campus Updates Actions (Items 16, 17, 18: Conference, Student Activities, Media Presence)
  const addCampusUpdate = (item) => {
    setCampusUpdates(prev => [{ ...item, id: Date.now() }, ...prev]);
    showToast("Campus update published!");
  };

  const updateCampusUpdate = (id, fields) => {
    setCampusUpdates(prev => prev.map(u => u.id === id ? { ...u, ...fields } : u));
    showToast("Campus update modified!");
  };

  const deleteCampusUpdate = (id) => {
    setCampusUpdates(prev => prev.filter(u => u.id !== id));
    showToast("Campus update removed.", "info");
  };

  // University Weblinks Actions (Item 20)
  const addWeblink = (link) => {
    setWeblinks(prev => [...prev, { ...link, id: Date.now() }]);
    showToast("University weblink added!");
  };

  const updateWeblink = (id, fields) => {
    setWeblinks(prev => prev.map(w => w.id === id ? { ...w, ...fields } : w));
    showToast("University weblink updated!");
  };

  const deleteWeblink = (id) => {
    setWeblinks(prev => prev.filter(w => w.id !== id));
    showToast("University weblink removed.", "info");
  };

  // Fee Particulars Actions (Item 10)
  const addFeeParticular = (fee) => {
    setFeeParticulars(prev => [...prev, { ...fee, id: Date.now() }]);
    showToast("Fee particular added!");
  };

  const updateFeeParticular = (id, fields) => {
    setFeeParticulars(prev => prev.map(f => f.id === id ? { ...f, ...fields } : f));
    showToast("Fee particular updated!");
  };

  const deleteFeeParticular = (id) => {
    setFeeParticulars(prev => prev.filter(f => f.id !== id));
    showToast("Fee particular removed.", "info");
  };

  // Reset to initial demo data
  const resetToFactoryDefaults = () => {
    setSettings(INITIAL_SETTINGS);
    setCourses(INITIAL_COURSES);
    setNotices(INITIAL_NOTICES);
    setApplications(INITIAL_APPLICATIONS);
    setFaculty(INITIAL_FACULTY);
    setGallery(INITIAL_GALLERY);
    setInquiries(INITIAL_INQUIRIES);
    setHeroSlides(INITIAL_HERO_SLIDES);
    setHighlights(INITIAL_HIGHLIGHTS);
    setTestimonials(INITIAL_TESTIMONIALS);
    setGovernors(INITIAL_GOVERNORS);
    setManagingCommittee(INITIAL_MANAGING_COMMITTEE);
    setAdvisoryCouncil(INITIAL_ADVISORY_COUNCIL);
    setApprovals(INITIAL_APPROVALS);
    setPublicDisclosures(INITIAL_PUBLIC_DISCLOSURES);
    setSocialInitiatives(INITIAL_SOCIAL_INITIATIVES);
    setDownloadAssets(INITIAL_DOWNLOAD_ASSETS);
    setScholarships(INITIAL_SCHOLARSHIPS);
    showToast("System reset to clean initial demo data!", "info");
  };

  return (
    <AppContext.Provider value={{
      settings,
      courses,
      notices,
      applications,
      faculty,
      gallery,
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
      toggleCourseAdmission,
      submitApplication,
      updateApplicationStatus,
      addFaculty,
      updateFaculty,
      deleteFaculty,
      addGalleryItem,
      updateGalleryItem,
      deleteGalleryItem,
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
