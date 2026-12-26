import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '../components/public/Navbar';
import MarqueeAlert from '../components/public/MarqueeAlert';
import Footer from '../components/public/Footer';
import {
  BookOpen, Briefcase, GraduationCap, CheckCircle2, ChevronRight,
  Download, Globe, Loader2
} from 'lucide-react';
import { postCardBcom, postCardBba, postCardBa } from '../assets/assetImages';
import examBoPdf from '../assets/sample-papers/Exam-BO.pdf';
import examStPdf from '../assets/sample-papers/Exam-ST.pdf';
import examBcPdf from '../assets/sample-papers/Exam-BC.pdf';
import examCaPdf from '../assets/sample-papers/Exam-CA.pdf';
import examFnhPdf from '../assets/sample-papers/Exam-FNH.pdf';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_UNIVERSITY,
  getCourseDefaults,
  getCourseVisual
} from '../data/courseDefaults';

const COURSE_PHOTOS = {
  bba: postCardBba,
  bcom: postCardBcom,
  ba: postCardBa
};

function careerIcon(title = '') {  const normalized = title.toLowerCase();
  if (normalized.includes('further') || normalized.includes('stud')) return GraduationCap;
  if (normalized.includes('employment') || normalized.includes('industry')) return Briefcase;
  return Globe;
}

// Examination papers are local PDF assets, available for the seeded B.Com program.
const EXAM_PAPERS = [
  { year: 1, sem: 'I', code: 'C010101T', title: 'Business Organisation', type: 'Theory', file: examBoPdf, fileName: 'Exam-BO.pdf' },
  { year: 1, sem: 'I', code: 'C010102T', title: 'Business Statistics', type: 'Theory', file: examStPdf, fileName: 'Exam-ST.pdf' },
  { year: 1, sem: 'I', code: 'C010103T', title: 'Business Communication', type: 'Theory', file: examBcPdf, fileName: 'Exam-BC.pdf' },
  { year: 1, sem: 'I', code: 'C010104T', title: 'Introduction to Computer Application', type: 'Theory', file: examCaPdf, fileName: 'Exam-CA.pdf' },
  { year: 1, sem: 'I', code: 'Z010101T', title: 'Food Nutrition and Hygiene', type: 'Co-Curricular', file: examFnhPdf, fileName: 'Exam-FNH.pdf' }
];

function buildProgram(course) {
  const visual = getCourseVisual(course.code);
  const defaults = getCourseDefaults(course.code);
  const highlights = Array.isArray(course.highlights) && course.highlights.length
    ? course.highlights
    : (defaults.features || []);
  const career = Array.isArray(course.careerScope) && course.careerScope.length
    ? course.careerScope
    : (defaults.careerScope || []);
  const semesters = Array.isArray(course.semesters) && course.semesters.length
    ? course.semesters
    : (defaults.semesters || []);

  return {
    ...defaults,
    ...course,
    key: visual.key,
    visual,
    displayCode: visual.displayCode,
    contentBadge: visual.contentBadge,
    shortName: visual.shortName,
    title: course.title || visual.tabLabel,
    badge: visual.contentBadge,
    description: course.description || defaults.description || '',
    features: highlights,
    disciplines: course.disciplines || defaults.disciplines || '',
    careerScope: career
      .filter(path => !String(path.title || '').toLowerCase().includes('overseas'))
      .map((path, index) => ({
        icon: careerIcon(path.title),
        title: path.title || `Career Path ${index + 1}`,
        items: Array.isArray(path.items) ? path.items : []
      })),
    semesters,
    photo: course.postcardImageUrl || COURSE_PHOTOS[visual.photoKey] || '',
    syllabusUrl: course.syllabusUrl && course.syllabusUrl !== '#'
      ? course.syllabusUrl
      : 'https://education-policy.ccsuniversity.ac.in/ccsuniversity.ac.in/ccsu/education-policy.html',
    university: course.university || DEFAULT_UNIVERSITY,
    annualFee: Number(course.annualFee || 0),
    eligibility: course.eligibility || '',
    duration: course.degree || `${course.durationYears || 3} Years (${course.totalSemesters || 6} Semesters)`
  };
}

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { courses } = useApp();

  const programs = useMemo(
    () => (courses || []).map(buildProgram),
    [courses]
  );

  const requestedTab = searchParams.get('tab');
  const fallbackProgram = programs.find(p => p.key === 'bcom') || programs[0];
  const currentProgram = programs.find(p => p.key === requestedTab) || fallbackProgram;
  const currentTab = currentProgram?.key;

  const setTab = (tabKey) => {
    setSearchParams({ tab: tabKey });
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  return (
    <div className="inner-page-root">
      <Navbar />
      <MarqueeAlert />

      <div className="page-hero-banner">
        <div className="container">
          <div className="hero-breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Courses</span> <span>/</span> <span className="active">{currentProgram?.displayCode || 'Programs'}</span>
          </div>
          <h1 className="page-main-heading">Undergraduate Degree Programs</h1>
          <p className="page-sub-lead">
            Curricula structured as per National Education Policy (NEP 2020) and affiliated to Chaudhary Charan Singh University, Meerut.
          </p>
        </div>
      </div>

      <div className="container page-content-container">
        <div className="page-layout-grid">
          {/* Left Sidebar */}
          <aside className="page-sidebar-menu">
            <div className="sidebar-menu-card">
              <div className="sidebar-title">Programs Offered</div>
              <ul className="sidebar-tab-list">
                {programs.map((p) => (
                  <li key={p.key}>
                    <button
                      onClick={() => setTab(p.key)}
                      className={`sidebar-tab-btn ${currentTab === p.key ? 'active' : ''}`}
                    >
                      <span className="tab-icon"><BookOpen size={17} /></span>
                      <span className="tab-text">{p.displayCode} - {p.title}</span>
                      <ChevronRight size={15} className="tab-chevron" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="sidebar-contact-pill">
                <div className="pill-title">Admissions Open</div>
                <p>Register online via official application form:</p>
                <Link
                  to="/application-form"
                  className="btn-primary-gold"
                  style={{ width: '100%', marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: 800, padding: '0.55rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
                >
                  Apply Online Now
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Main Content */}
          <main className="page-main-content">
            {!currentProgram && (
              <div className="tab-content-card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <Loader2 size={22} className="spin" style={{ marginBottom: '0.5rem' }} />
                <p>Program details are being updated. Please check back shortly.</p>
              </div>
            )}

            {currentProgram && (
              <div className="tab-content-card">
                <div className="content-badge">{currentProgram.badge}</div>
                <h2 className="content-heading">{currentProgram.title}</h2>

                {/* Program overview strip */}
                <div className="course-specs-grid-box" style={{ marginBottom: '2rem' }}>
                  <div className="spec-grid-item">
                    <span className="spec-grid-label">COURSE DURATION</span>
                    <span className="spec-grid-val">{currentProgram.duration}</span>
                  </div>
                  <div className="spec-grid-item">
                    <span className="spec-grid-label">ANNUAL TUITION FEE</span>
                    <span className="spec-grid-val fee-val">₹ {currentProgram.annualFee.toLocaleString()}/- per year</span>
                  </div>
                  <div className="spec-grid-item">
                    <span className="spec-grid-label">ELIGIBILITY CRITERIA</span>
                    <span className="spec-grid-val">{currentProgram.eligibility}</span>
                  </div>
                  <div className="spec-grid-item">
                    <span className="spec-grid-label">AWARDING UNIVERSITY</span>
                    <span className="spec-grid-val">{currentProgram.university}</span>
                  </div>
                </div>

                {/* 2-Column Split: Key Features on Left | Full Official Postcard on Right */}
                <div className="course-program-split-grid">
                  {/* Left Column: Key Features */}
                  <div className="course-section-block">
                    {currentProgram.disciplines && (
                      <div className="disciplines-ribbon" style={{ marginBottom: '1.25rem' }}>
                        Seven Disciplines Offered: <strong>{currentProgram.disciplines}</strong>
                      </div>
                    )}

                    <h3 className="section-sub-title">Key Features about the Program</h3>
                    <ul className="salient-list">
                      {currentProgram.features.map((feature, index) => (
                        <li key={index}><CheckCircle2 size={18} className="check-ico" /> <span>{feature}</span></li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Full Course Postcard Photo */}
                  <div className="course-postcard-col">
                    {currentProgram.photo && (
                      <div className="course-full-postcard-card">
                        <img
                          src={currentProgram.photo}
                          alt={`${currentProgram.title} Official Course Postcard`}
                          className="course-full-postcard-img"
                        />
                      </div>
                    )}
                    <div className="course-postcard-apply-bar">
                      <Link
                        to="/application-form"
                        className="btn-primary-gold"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '100%',
                          padding: '0.75rem 1rem',
                          fontSize: '0.92rem',
                          fontWeight: 800,
                          borderRadius: '8px',
                          textDecoration: 'none',
                          boxShadow: '0 4px 12px rgba(212, 175, 55, 0.25)'
                        }}
                      >
                        Apply Online
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Curriculum Table */}
                {currentProgram.semesters.length > 0 && (
                  <div className="course-section-block" style={{ marginTop: '2.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                      <h3 className="section-sub-title" style={{ margin: 0 }}>- List of Major Courses &amp; Minor Electives</h3>
                      <a
                        href={currentProgram.syllabusUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-gold"
                        style={{ fontSize: '0.85rem', fontWeight: 800, padding: '0.45rem 0.95rem' }}
                      >
                        <Download size={14} /> Download {currentProgram.shortName} Syllabus (PDF)
                      </a>
                    </div>

                    <div className="table-responsive-wrapper" style={{ border: '2px solid #555555', borderRadius: '4px', overflow: 'hidden', background: '#ffffff' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', fontFamily: 'inherit' }}>
                        <thead>
                          <tr style={{ background: '#f8fafc', borderBottom: '2px solid #555555' }}>
                            <th style={{ border: '1px solid #777777', padding: '6px 8px', textAlign: 'center', width: '55px', fontWeight: 900, color: '#000000' }}>Year</th>
                            <th style={{ border: '1px solid #777777', padding: '6px 8px', textAlign: 'center', width: '55px', fontWeight: 900, color: '#000000' }}>Sem.</th>
                            <th style={{ border: '1px solid #777777', padding: '6px 10px', textAlign: 'center', width: '120px', fontWeight: 900, color: '#000000' }}>Course Code</th>
                            <th style={{ border: '1px solid #777777', padding: '6px 12px', textAlign: 'left', fontWeight: 900, color: '#000000' }}>Paper Title</th>
                            <th style={{ border: '1px solid #777777', padding: '6px 10px', textAlign: 'center', width: '130px', fontWeight: 900, color: '#000000' }}>Theory/Practical</th>
                            <th style={{ border: '1px solid #777777', padding: '6px 8px', textAlign: 'center', width: '70px', fontWeight: 900, color: '#000000' }}>Credits</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentProgram.semesters.map((semester) => {
                            const subjects = semester.subjects || [];
                            const year = Math.ceil((semester.sem || 1) / 2);
                            return subjects.map((subject, index) => (
                              <tr key={`${semester.sem}-${index}`} style={{ borderBottom: '1px solid #777777' }}>
                                {index === 0 && (
                                  <td rowSpan={subjects.length} style={{ border: '1px solid #777777', textAlign: 'center', verticalAlign: 'middle', fontWeight: 800, color: '#000000', padding: '4px' }}>
                                    {year}
                                  </td>
                                )}
                                {index === 0 && (
                                  <td rowSpan={subjects.length} style={{ border: '1px solid #777777', textAlign: 'center', verticalAlign: 'middle', fontWeight: 800, color: '#000000', padding: '4px' }}>
                                    {semester.sem}
                                  </td>
                                )}
                                <td style={{ border: '1px solid #777777', textAlign: 'center', padding: '4px 6px', fontWeight: 800, color: '#000000' }}>
                                  {subject.code}
                                </td>
                                <td style={{ border: '1px solid #777777', padding: '4px 10px', color: '#000000', fontWeight: 700 }}>
                                  {subject.name}
                                </td>
                                <td style={{ border: '1px solid #777777', textAlign: 'center', padding: '4px 6px', color: '#000000', fontWeight: 600 }}>
                                  {subject.type || 'Theory'}
                                </td>
                                <td style={{ border: '1px solid #777777', textAlign: 'center', padding: '4px 6px', fontWeight: 800, color: '#000000' }}>
                                  {subject.credits ?? 4}
                                </td>
                              </tr>
                            ));
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Career Opportunities */}
                {currentProgram.careerScope.length > 0 && (
                  <div className="course-section-block" style={{ marginTop: '2.5rem' }}>
                    <h3 className="section-sub-title">Career Opportunities for {currentProgram.shortName}</h3>
                    <div className="career-pathways-grid">
                      {currentProgram.careerScope.map((path, index) => {
                        const PathIcon = path.icon;
                        return (
                          <div className="pathway-card" key={index}>
                            <div className="path-head"><PathIcon size={20} /> {path.title}</div>
                            <ul>
                              {path.items.map((item, itemIndex) => (
                                <li key={itemIndex}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Download University Examination Papers (B.Com sample papers) */}
                {currentProgram.key === 'bcom' && (
                  <div className="course-section-block" style={{ marginTop: '2.5rem' }}>
                    <h3 className="section-sub-title">Download University Examination Papers</h3>
                    <div className="table-responsive-wrapper">
                      <table className="styled-academic-table">
                        <thead>
                          <tr>
                            <th>Year</th>
                            <th>Sem.</th>
                            <th>Course Code</th>
                            <th>Paper Title</th>
                            <th>Theory/Practical</th>
                            <th>Download</th>
                          </tr>
                        </thead>
                        <tbody>
                          {EXAM_PAPERS.map((paper, i) => (
                            <tr key={i}>
                              <td style={{ color: '#000000', fontWeight: 700 }}>{paper.year}</td>
                              <td style={{ color: '#000000', fontWeight: 800 }}><strong>{paper.sem}</strong></td>
                              <td><span className="code-badge" style={{ color: '#000000', fontWeight: 800 }}>{paper.code}</span></td>
                              <td style={{ color: '#000000', fontWeight: 700 }}>{paper.title}</td>
                              <td><span className="type-tag theory">{paper.type}</span></td>
                              <td>
                                <a
                                  href={paper.file}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  download={paper.fileName}
                                  className="paper-download-link"
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.4rem',
                                    background: '#592106',
                                    color: '#ffffff',
                                    padding: '0.4rem 0.85rem',
                                    borderRadius: '6px',
                                    fontSize: '0.82rem',
                                    fontWeight: 800,
                                    textDecoration: 'none',
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                                  }}
                                >
                                  <Download size={14} /> Paper PDF
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
