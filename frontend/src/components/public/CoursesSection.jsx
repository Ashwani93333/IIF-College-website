import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, TrendingUp, Calculator, BookOpen,
  Sparkles, GraduationCap, Briefcase, ShieldCheck, Globe, Loader2
} from 'lucide-react';

import { postCardBba, postCardBcom, postCardBa } from '../../assets/assetImages';
import { useApp } from '../../context/AppContext';
import {
  COURSE_VISUALS,
  DEFAULT_UNIVERSITY,
  getCourseDefaults,
  getCourseVisual
} from '../../data/courseDefaults';

const COURSE_PHOTOS = {
  bba: postCardBba,
  bcom: postCardBcom,
  ba: postCardBa
};

const COURSE_ICONS = {
  management: TrendingUp,
  commerce: Calculator,
  humanities: BookOpen
};

function opportunityIcon(title = '') {
  const normalized = title.toLowerCase();
  if (normalized.includes('further') || normalized.includes('stud')) return GraduationCap;
  if (normalized.includes('employment') || normalized.includes('industry')) return Briefcase;
  return Globe;
}

function buildDisplayCourse(course) {
  const visual = getCourseVisual(course.code);
  const defaults = getCourseDefaults(course.code);
  const highlights = Array.isArray(course.highlights) && course.highlights.length
    ? course.highlights
    : (defaults.whyPoints || []);
  const hasStructuredCareer = Array.isArray(course.careerScope)
    && course.careerScope.length > 0
    && typeof course.careerScope[0] === 'object'
    && Array.isArray(course.careerScope[0]?.items);
  const career = hasStructuredCareer
    ? course.careerScope
    : (defaults.careerScope || []);

  return {
    ...defaults,
    ...course,
    key: visual.key,
    visual,
    icon: COURSE_ICONS[visual.iconKey] || BookOpen,
    tabLabel: visual.tabLabel,
    shortName: visual.shortName,
    displayCode: visual.displayCode,
    approvalBadge: course.approvalBadge || visual.approvalBadge,
    acClassroom: visual.acClassroom,
    description: course.description || defaults.description || '',
    duration: course.degree || `${course.durationYears || 3} Years (${course.totalSemesters || 6} Semesters)`,
    annualFee: Number(course.annualFee || 0),
    eligibility: course.eligibility || '',
    university: course.university || DEFAULT_UNIVERSITY,
    whyPoints: highlights,
    opportunities: career
      .filter(path => !String(path.title || '').toLowerCase().includes('overseas'))
      .map((path, index) => ({
        icon: opportunityIcon(path.title),
        title: path.title || `Career Path ${index + 1}`,
        items: Array.isArray(path.items) ? path.items : []
      })),
    photo: course.postcardImageUrl || COURSE_PHOTOS[visual.photoKey] || ''
  };
}

export default function CoursesSection() {
  const { courses } = useApp();
  const [activeCourseKey, setActiveCourseKey] = useState(COURSE_VISUALS.BBA.key);

  const displayCourses = useMemo(
    () => (courses || []).filter(course => course.isAdmissionsOpen !== false).map(buildDisplayCourse),
    [courses]
  );

  const activeKey = displayCourses.some(course => course.key === activeCourseKey)
    ? activeCourseKey
    : displayCourses[0]?.key;

  const currentCourse = displayCourses.find(c => c.key === activeKey) || displayCourses[0];

  return (
    <section className="section course-split-section theme-plum-band" id="programs">
      <div className="container">
        {/* Section Header (Centered Flanked Design matching benchmark) */}
        <div className="landing-section-header">
          <div className="landing-section-title-wrap">
            <h2 className="landing-section-title">Undergraduate Degree Programs (NEP 2020)</h2>
          </div>
          <p className="landing-section-subtitle">
            <span className="affiliation-highlight-badge">
              Affiliated to Chaudhary Charan Singh University, Meerut (UGC Category-1 NAAC A++)
            </span>
          </p>
        </div>

        {displayCourses.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-muted)' }}>
            <Loader2 size={22} className="spin" style={{ marginBottom: '0.5rem' }} />
            <p style={{ margin: 0 }}>Program details are being updated. Please check back shortly.</p>
          </div>
        )}

        {displayCourses.length > 0 && currentCourse && (
          <>
            {/* Top Program Navigation Tabs */}
            <div className="course-nav-tabs-wrapper">
              <div className="course-nav-tabs">
                {displayCourses.map(course => {
                  const IconComp = course.icon;
                  const isActive = course.key === activeKey;
                  return (
                    <button
                      key={course.key}
                      type="button"
                      onClick={() => setActiveCourseKey(course.key)}
                      className={`course-nav-tab-btn ${isActive ? 'active' : ''}`}
                    >
                      <span className="tab-btn-icon"><IconComp size={16} /></span>
                      <span className="tab-btn-title">{course.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Master Course Showcase Card */}
            <div className="course-showcase-card">
              {/* Top row: academic details on the left, full postcard photo on the right */}
              <div className="course-showcase-main-grid">
                <div className="course-showcase-left">
                  {/* Course Heading at the top of the card */}
                  <h3 className="course-showcase-title">{currentCourse.title}</h3>

                  {/* Approval badge & classroom pill */}
                  <div className="course-top-row">
                    {currentCourse.approvalBadge && (
                      <div className="course-approval-badge-card">
                        <span className="approval-icon"><ShieldCheck size={20} /></span>
                        <span className="approval-copy">
                          <strong>{currentCourse.approvalBadge}</strong>
                          <small>Government-recognized technical program</small>
                        </span>
                      </div>
                    )}

                    <div className="course-showcase-pill-row">
                      <span className="course-showcase-pill ac-pill">
                        <Sparkles size={13} /> {currentCourse.acClassroom}
                      </span>
                    </div>
                  </div>

                  {/* Lead Description */}
                  <p className="course-showcase-desc">{currentCourse.description}</p>

                  {/* Key Academic Specs 2x2 Box */}
                  <div className="course-specs-grid-box">
                    <div className="spec-grid-item">
                      <span className="spec-grid-label">COURSE DURATION</span>
                      <span className="spec-grid-val">{currentCourse.duration}</span>
                    </div>
                    <div className="spec-grid-item">
                      <span className="spec-grid-label">ANNUAL TUITION FEE</span>
                      <span className="spec-grid-val fee-val">
                        ₹ {Number(currentCourse.annualFee || 0).toLocaleString()}/- per year
                      </span>
                    </div>
                    <div className="spec-grid-item">
                      <span className="spec-grid-label">ELIGIBILITY CRITERIA</span>
                      <span className="spec-grid-val">{currentCourse.eligibility}</span>
                    </div>
                    <div className="spec-grid-item">
                      <span className="spec-grid-label">AWARDING UNIVERSITY</span>
                      <span className="spec-grid-val">{currentCourse.university}</span>
                    </div>
                  </div>

                  {/* Opportunities After Course — placed where the Apply button used to be */}
                  {currentCourse.opportunities.length > 0 && (
                    <div className="course-opportunities-block">
                      <h4 className="opportunities-heading">Opportunities After {currentCourse.shortName}</h4>
                      <div className="opportunity-single-card">
                        <div className="opportunities-grid">
                          {currentCourse.opportunities.map((path, i) => {
                            const PathIcon = path.icon;
                            return (
                              <div key={i} className="opportunity-group">
                                <div className="opportunity-head">
                                  <PathIcon size={17} /> {path.title}
                                </div>
                                <ul>
                                  {path.items.map((item, j) => (
                                    <li key={j}>
                                      <CheckCircle2 size={14} /> <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Full postcard photo, shown completely (no cropping) */}
                <div className="course-showcase-right">
                  {currentCourse.photo && (
                    <div className="course-template-photo-wrapper">
                      <img
                        src={currentCourse.photo}
                        alt={`${currentCourse.title} Information Template`}
                        className="course-template-full-img"
                      />
                    </div>
                  )}

                  {/* Apply Online sits centered cleanly below the photo */}
                  <div className="course-photo-cta">
                    <Link to="/application-form" className="btn-course-apply">
                      <GraduationCap size={20} /> Apply Online
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
