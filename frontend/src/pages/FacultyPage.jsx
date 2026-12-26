import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '../components/public/Navbar';
import MarqueeAlert from '../components/public/MarqueeAlert';
import Footer from '../components/public/Footer';
import { BookOpen, Award, Users, ChevronRight, CheckCircle2, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEFAULT_FACULTY, toFacultyDirectoryEntry } from '../utils/facultyUtils';

export default function FacultyPage() {
  const { faculty } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'directory';
  const [selectedDept, setSelectedDept] = useState('ALL');

  const setTab = (tabKey) => {
    setSearchParams({ tab: tabKey });
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const tabs = [
    { key: 'directory', label: 'Faculty Directory', icon: <Users size={17} /> },
    { key: 'research', label: 'Research & Contributions', icon: <BookOpen size={17} /> },
    { key: 'councils', label: 'Academic Councils', icon: <Award size={17} /> }
  ];

  // Live faculty directory from the database (Admin -> Faculty CMS). The
  // bundled profiles remain a fallback only when the database is empty.
  const sourceFaculty = Array.isArray(faculty) && faculty.length > 0 ? faculty : DEFAULT_FACULTY;
  const facultyList = sourceFaculty.map(toFacultyDirectoryEntry);

  const departmentFilters = Array.from(
    new Set(facultyList.map(f => f.department).filter(Boolean))
  );
  const hasPrincipal = facultyList.some(
    f => f.departmentTag === "Principal's Desk" || f.position.toLowerCase().includes('principal')
  );
  const filterOptions = [
    { key: 'ALL', label: `All Faculty (${facultyList.length})` },
    ...(hasPrincipal ? [{ key: 'Principal', label: 'Principal' }] : []),
    ...departmentFilters.map(dept => ({
      key: dept,
      label: dept.replace(/^Department of\s+/i, '')
    }))
  ];

  const filteredFaculty = selectedDept === 'ALL'
    ? facultyList
    : facultyList.filter(f => {
        if (selectedDept === 'Principal') {
          return (
            f.departmentTag === "Principal's Desk" ||
            f.position.toLowerCase().includes('principal')
          );
        }
        return f.department === selectedDept;
      });

  return (
    <div className="inner-page-root">
      <Navbar />
      <MarqueeAlert />

      <div className="page-hero-banner">
        <div className="container">
          <div className="hero-breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Faculty</span> <span>/</span> <span className="active">{tabs.find(t => t.key === currentTab)?.label || 'Directory'}</span>
          </div>
          <h1 className="page-main-heading">Faculty &amp; Academic Mentors</h1>
          <p className="page-sub-lead">
            Distinguished &amp; renowned faculty educated and worked in premier institutions across India and globally.
          </p>
        </div>
      </div>

      <div className="container page-content-container">
        <div className="page-layout-grid">
          {/* Left Sidebar */}
          <aside className="page-sidebar-menu">
            <div className="sidebar-menu-card">
              <div className="sidebar-title">Faculty Navigation</div>
              <ul className="sidebar-tab-list">
                {tabs.map((tab) => (
                  <li key={tab.key}>
                    <button 
                      onClick={() => setTab(tab.key)}
                      className={`sidebar-tab-btn ${currentTab === tab.key ? 'active' : ''}`}
                    >
                      <span className="tab-icon">{tab.icon}</span>
                      <span className="tab-text">{tab.label}</span>
                      <ChevronRight size={15} className="tab-chevron" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="sidebar-contact-pill">
                <div className="pill-title">Academic Advisory</div>
                <p>1:1 Student Faculty Mentorship Program</p>
                <Link to="/about?tab=contact" className="pill-phone">Connect with Faculty &rarr;</Link>
              </div>
            </div>
          </aside>

          {/* Right Main Content */}
          <main className="page-main-content">
            {/* 1. Directory */}
            {currentTab === 'directory' && (
              <div className="tab-content-card">
                <div className="content-badge">CORE FACULTY ADVANTAGE</div>
                <h2 className="content-heading">Faculty Directory</h2>
                
                {/* Academic Overview Block */}
                <div className="faculty-pedigree-box">
                  <p className="lead-note">
                    <strong>The students will have an advantage of studying under the guidance of the Core Faculty:</strong>
                  </p>
                  <p>
                    Distinguished &amp; Renowned Faculty educated and / or worked in some of the best institutions : <strong>IIT, Delhi; SRCC; Delhi School of Economics, Delhi University; Columbia Univ. (USA); Cleveland State University (USA); London School of Eco. (UK); London Business School (UK); ABU (Nigeria) SIDA (Sweden); Univ. of Fiji (FIJI); World Bank (USA)</strong>.
                  </p>
                  <p>
                    Has to its credit over <strong>140 books, more than 250 articles, 600+ book reviews; 120+ bibliographies of about 25+ pages each; over 1000+ Radio / TV talks</strong> and its views &amp; opinions appearing more than 3,000 times in national dailies on economic issues and organised / participating in 1000+ seminars &amp; conferences and organised / lectured in <strong>550+ MDPs globally</strong>. It is well known for its Significant Pathbreaking Research Contributions.
                  </p>
                  <div className="air-tv-badge">
                    <CheckCircle2 size={18} />
                    <span>IIFCCMS faculty has appeared in more than <strong>500+ AIR/TV interviews</strong> during 2017-2021.</span>
                  </div>
                </div>

                {/* Filter Bar */}
                <div className="faculty-filter-bar">
                  <div className="faculty-filter-label">
                    <Filter size={16} />
                    <span>Filter Department:</span>
                  </div>
                  <div className="faculty-filter-buttons">
                    {filterOptions.map(option => (
                      <button
                        key={option.key}
                        className={`filter-btn ${selectedDept === option.key ? 'active' : ''}`}
                        onClick={() => setSelectedDept(option.key)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Faculty Custom Cards Matching User Design */}
                <div className="faculty-showcase-container">
                  {filteredFaculty.map((f) => (
                    <div key={f.id} className="faculty-showcase-card">
                      {/* Left: Square Photo Column */}
                      <div className="faculty-showcase-photo-col">
                        <div className="faculty-photo-square-box">
                          <img src={f.photo} alt={f.name} className="faculty-portrait-img" />
                          <div className="faculty-photo-corner-accent" />
                        </div>
                        <span className="faculty-photo-tag-pill">{f.departmentTag}</span>
                      </div>

                      {/* Right: Golden Profile Info Column */}
                      <div className="faculty-showcase-info-col">
                        <div className="faculty-gold-accent-line" />
                        <h3 className="faculty-showcase-name">{f.name.toUpperCase()}</h3>
                        <p className="faculty-showcase-designation">{f.position}</p>
                        
                        <div className="faculty-showcase-divider" />
                        
                        <h4 className="faculty-showcase-profile-title">Profile</h4>
                        <p className="faculty-showcase-bio">
                          {f.profile}
                        </p>

                        <div className="faculty-showcase-meta-group">
                          <div className="faculty-meta-row">
                            <span className="faculty-meta-badge-label">Qualifications:</span>
                            <span className="faculty-meta-badge-text">{f.qualifications}</span>
                          </div>
                          <div className="faculty-meta-row">
                            <span className="faculty-meta-badge-label">Specialisation:</span>
                            <span className="faculty-meta-badge-text highlight-spec">{f.specialisation}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Research & Contributions */}
            {currentTab === 'research' && (
              <div className="tab-content-card">
                <div className="content-badge">SCHOLARSHIP &amp; PUBLICATIONS</div>
                <h2 className="content-heading">Research &amp; Case Development</h2>

                <div className="rich-text-content">
                  <p>
                    Faculty members at IIF CCMS have contributed over 140 books, 250+ articles, 600+ book reviews, and 120+ bibliographies across corporate finance, international economics, banking models, and capital markets.
                  </p>
                  <p>
                    Our academicians actively guide student research dissertations and publish in reputed peer-reviewed journals including <em>Finance India</em>.
                  </p>
                </div>
              </div>
            )}

            {/* 3. Academic Councils */}
            {currentTab === 'councils' && (
              <div className="tab-content-card">
                <div className="content-badge">ACADEMIC BODIES</div>
                <h2 className="content-heading">Academic Supervisory Councils</h2>

                <div className="rich-text-content">
                  <p>
                    Supervised by the Staff Council, Academic Standards Committee, and the Student Faculty Committee ensuring transparent assessment, timely syllabus coverage, and continuous internal evaluations.
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
