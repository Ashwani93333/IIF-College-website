import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '../components/public/Navbar';
import MarqueeAlert from '../components/public/MarqueeAlert';
import Footer from '../components/public/Footer';
import { useApp } from '../context/AppContext';
import {
  History, Target, Award, Users, Shield,
  GraduationCap, ListChecks, Phone, Mail, MapPin,
  ChevronRight, ExternalLink, BookOpen, CheckCircle2,
  Building2, FileText, HeartHandshake, ShieldCheck, Download
} from 'lucide-react';

import {
  iif1, iif2, iif3, iif4,
  imgChHistory, imgChClassroom, imgChHeritage2,
  imgPgVision, imgPgMission, imgPgChairmanHonor,
  imgPgChairmanAIMA, imgPgAJ1, imgPgADBPresident, imgPgMauritiusVP,
  imgPgPrincipalDesk, imgPgCampusFoyer, imgPgCulturalEvents,
  imgPgBoardroom, imgPgAdminSecretariat, imgPgCounseling,
  imgPgDignitaryMeeting, imgPgFacultyCouncil, imgPgConclaveStage,
  imgPgMediaBriefing, imgPgAcademicHall,
  mcPhoto, facManjuAgarwal, facChairman,
  infraMainBuilding, infraBuilding1, infraBuilding2
} from '../assets/assetImages';
import visionGraphic from '../assets/vision.png';
import missionGraphic from '../assets/mission.png';

// Authentic PDF Download Badge matching reference screenshots
function PdfDownloadBadge({ label, fileUrl }) {
  const handleClick = (e) => {
    if (!fileUrl) {
      e.preventDefault();
      alert(`No PDF file uploaded yet for ${label || 'this document'}.`);
    }
  };

  return (
    <a
      href={fileUrl || '#download-pdf'}
      target={fileUrl ? '_blank' : undefined}
      rel={fileUrl ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      className="official-pdf-badge"
      title={fileUrl ? `Download ${label || 'Document'} PDF` : 'PDF not available'}
    >
      <div className="pdf-paper-icon">
        <svg width="24" height="30" viewBox="0 0 24 30" fill="none">
          <path d="M2 2C2 0.895431 2.89543 0 4 0H16L22 6V28C22 29.1046 21.1046 30 20 30H4C2.89543 30 2 29.1046 2 28V2Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <path d="M16 0V6H22" fill="#e2e8f0" />
          <rect x="4" y="14" width="16" height="11" rx="1.5" fill="#ef4444" />
          <text x="12" y="22.5" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">PDF</text>
          <path d="M12 5V11M12 11L9.5 8.5M12 11L14.5 8.5" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {label && <span className="pdf-label-text">{label}</span>}
    </a>
  );
}

export default function AboutPage() {
  const {
    governors,
    managingCommittee,
    advisoryCouncil,
    principalDesk,
    approvals,
    publicDisclosures,
    socialInitiatives
  } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'history';
  const advisoryMembers = advisoryCouncil || [];
  const governorMembers = governors || [];
  const committeeMembers = managingCommittee || [];
  const approvalDocs = approvals || [];
  const disclosureDocs = publicDisclosures || [];
  const socialItems = socialInitiatives || [];

  const setTab = (tabKey) => {
    setSearchParams({ tab: tabKey });
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const tabs = [
    { key: 'history', label: 'History', icon: <History size={17} /> },
    { key: 'vision-mission', label: 'Vision & Mission', icon: <Target size={17} /> },
    { key: 'chairman', label: 'Chairman & Founder', icon: <Award size={17} /> },
    { key: 'board-of-governors', label: 'Board of Governors', icon: <Building2 size={17} /> },
    { key: 'managing-committee', label: 'Managing Committee', icon: <Users size={17} /> },
    { key: 'advisory-council', label: 'Advisory Council', icon: <Shield size={17} /> },
    { key: 'principal', label: 'Principal', icon: <GraduationCap size={17} /> },
    { key: 'approvals-affiliations', label: 'Approvals & Affiliations', icon: <CheckCircle2 size={17} /> },
    { key: 'public-disclosure', label: 'Public Disclosure', icon: <FileText size={17} /> },
    { key: 'social-initiatives', label: 'Social Initiatives', icon: <HeartHandshake size={17} /> },
    { key: 'committees', label: 'Councils & Committees', icon: <ListChecks size={17} /> },
    { key: 'contact', label: 'Contact Us', icon: <Phone size={17} /> }
  ];

  return (
    <div className="inner-page-root">
      <Navbar />
      <MarqueeAlert />

      {/* Hero Page Banner */}
      <div className="page-hero-banner">
        <div className="container">
          <div className="hero-breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>About Us</span> <span>/</span> <span className="active">{tabs.find(t => t.key === currentTab)?.label || 'Overview'}</span>
          </div>
          <h1 className="page-main-heading">About IIF CCMS</h1>
          <p className="page-sub-lead">
            Discover our institutional genesis, visionary leadership, statutory governance, and commitment to holistic higher education.
          </p>
        </div>
      </div>

      {/* Main Dual-Column Content Layout */}
      <div className="container page-content-container">
        <div className="page-layout-grid">
          {/* Left Sticky Sidebar Tabs */}
          <aside className="page-sidebar-menu">
            <div className="sidebar-menu-card">
              <div className="sidebar-title">About Us Navigation</div>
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
                <div className="pill-title">Need Guidance?</div>
                <p>Call our central secretariat helpline:</p>
                <a href="tel:9811971002" className="pill-phone">+91 98119 71002</a>
              </div>
            </div>
          </aside>

          {/* Right Dynamic View Area */}
          <main className="page-main-content">
            {/* 1. History */}
            {currentTab === 'history' && (
              <div className="tab-content-card">
                <div className="content-badge">GENESIS &amp; HERITAGE</div>
                <h2 className="content-heading">Institutional History</h2>

                {/* Top Golden/Amber Establishment Callout matching reference design */}
                <div className="history-gold-callout">
                  IIF College of Commerce &amp; Management Studies (IIF CCMS) is affiliated to Chaudhary Charan Singh (CCS) University, Meerut. IIF College of Commerce &amp; Management Studies is founded under a Public Charitable Trust duly registered U/S 12 of Income Tax Act 1961. It is a part of prestigious Indian Institute of Finance Group.
                </div>

                <div className="rich-text-content">
                  <p>
                    IIF College of Commerce &amp; Management Studies is one of the premier quality-driven educational institutes in the Greater Noida/Delhi-NCR region. Renowned for its academic excellence and pedigree, IIFCCMS consistently ranks among the top commerce and management colleges in Uttar Pradesh. The institute&apos;s commitment to holistic student development ensures that graduates are not only academically sound but also equipped with the skills and confidence to build successful futures.
                  </p>

                  <p>
                    The institute offers undergraduate programs including B.Com, B.B.A., and B.A., fostering a robust academic and professional environment with curricula structured as per the National Education Policy (NEP 2020).
                  </p>

                  <p>
                    The main campus of the College is spread over an area of <strong>6.47 acres</strong> in Knowledge Park III, Greater Noida (Delhi NCR), which has Academic Departments, Library, Meeting rooms, Staff room, Class rooms, Boys Common Room and Girls Common Room. The college imparts education at the graduate level and has facilities for research in the faculties of Commerce, Management and Arts.
                  </p>

                  <p>
                    IIFCCMS affiliated to CCSU Meerut is bestowed with distinguished faculty educated or taught in some of the Ivy institutions like <strong>SRCC, FMS, Delhi University, IIT Delhi, Columbia University (USA), Cleveland State University</strong>; excellent infrastructure, Wi-Fi campus, large library, sports and cultural facilities and has a focus on total personality development. IIFCCMS provides ample opportunities to seek admission to MBA of leading institutes in India and abroad, to pursue CA, CS and other post graduate courses like M.Com and/or get good placement in Industry, Banks, and financial institutions and motivate to prepare for civil services.
                  </p>

                  {/* Official Affiliation Letter Links */}
                  <div className="history-letter-links">
                    <Link to="/about?tab=affiliation" className="history-letter-link">
                      CCSU Affiliation Letter &amp; College Code 472/454
                    </Link>
                  </div>

                  {/* Further Enhancing Academic Credentials Section */}
                  <div className="history-credentials-block">
                    <h4 className="history-credentials-title">Further enhancing its academic credentials:</h4>
                    <ul className="history-credentials-list">
                      <li>IIFCCMS has a strong base in research and publications with over three and a half decades of experience through its sister concern - Indian Institute of Finance.</li>
                      <li>Published more than 150 volumes of <em>Finance India</em>, a prestigious quarterly journal of finance, more than 40 books, and organized over 150 seminars and conferences.</li>
                      <li>Curricula fully structured as per the National Education Policy (NEP 2020) and affiliated to Chaudhary Charan Singh University, Meerut.</li>
                      <li>The college is dedicated to the sacred memory of Late Shri K.B.L. Agarwal, an upright person, who stood for values and principles in life, was a great philanthropist and a social worker.</li>
                      <li>Focus on Total Personality Development with corporate internships, industry seminar exposure, and comprehensive career mentorship.</li>
                    </ul>

                    <p className="history-concluding-p">
                      IIFCCMS has received multiple accolades recognizing it as one of the top commerce and management institutes in North India and Uttar Pradesh, underscoring its reputation for academic quality, faculty pedigree, and infrastructure.
                    </p>
                  </div>

                  {/* 3-Photo Campus Gallery Row matching reference screenshot */}
                  <div className="history-gallery-row">
                    <div className="history-photo-card">
                      <img src={infraMainBuilding} alt="IIFCCMS Main Building" />
                    </div>
                    <div className="history-photo-card">
                      <img src={infraBuilding1} alt="IIFCCMS Campus Grounds" />
                    </div>
                    <div className="history-photo-card">
                      <img src={infraBuilding2} alt="IIFCCMS Academic Block" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Vision & Mission (Designed Exact as Uploaded Screenshot) */}
            {currentTab === 'vision-mission' && (
              <div className="tab-content-card">
                <div className="content-badge">INSTITUTIONAL CHARTER</div>
                <h2 className="content-heading">Vision &amp; Mission</h2>

                {/* Split Row 1: Vision Graphic + Vision Text */}
                <div className="tab-photo-split-block">
                  <div className="tab-photo-frame" style={{ background: '#fbf9f4', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem' }}>
                    <img src={visionGraphic} alt="IIFCCMS Institutional Vision" style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }} />
                  </div>
                  <div className="tab-split-content">
                    <h3 className="tab-split-subheading">Vision</h3>
                    <div className="tab-vision-quote">
                      <p>
                        &ldquo; To be an institute of repute, providing globally competent and socially sensitive professionals. &rdquo;
                      </p>
                    </div>
                    <p style={{ marginTop: '0.85rem', fontSize: '0.96rem', color: '#475569', fontWeight: 600 }}>
                      To emerge as a premier center of commerce, managerial acumen, and human values, nurturing ethically responsible global citizens.
                    </p>
                  </div>
                </div>

                {/* Split Row 2: Mission Graphic + Mission Text */}
                <div className="tab-photo-split-block">
                  <div className="tab-photo-frame" style={{ background: '#fbf9f4', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem' }}>
                    <img src={missionGraphic} alt="IIFCCMS Institutional Mission" style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }} />
                  </div>
                  <div className="tab-split-content">
                    <h3 className="tab-split-subheading">Mission</h3>
                    <ul className="tab-mission-list">
                      <li>
                        <span className="mission-num-badge">M1</span>
                        <span><strong>To provide state-of-the-art infrastructure</strong>, processes, Centers of excellence and Human resources.</span>
                      </li>
                      <li>
                        <span className="mission-num-badge">M2</span>
                        <span><strong>To inculcate qualities of leadership</strong>, professionalism, corporate understanding and executive competence.</span>
                      </li>
                      <li>
                        <span className="mission-num-badge">M3</span>
                        <span><strong>To imbibe and enhance human values</strong>, ethics and morals amongst students.</span>
                      </li>
                      <li>
                        <span className="mission-num-badge">M4</span>
                        <span><strong>To foster research, analytical inquiry</strong>, and industry-academia synergy under the National Education Policy (NEP 2020).</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Chairman & Founder */}
            {currentTab === 'chairman' && (
              <div className="tab-content-card">
                <div className="content-badge">FOUNDING LEADERSHIP</div>
                <h2 className="content-heading">Chairman &amp; Founder</h2>

                {/* Photo Split Layout with Yellow Background Card */}
                <div className="tab-photo-split-block" style={{ alignItems: 'stretch', marginBottom: '2rem' }}>
                  <div className="tab-photo-frame" style={{ minHeight: '280px' }}>
                    <img src={facChairman} alt="Prof. (Dr.) J.D. Agarwal, Founder Chairman" />
                    <div className="tab-photo-badge">FOUNDER &amp; CHIEF PATRON</div>
                  </div>
                  <div className="tab-split-content" style={{
                    background: '#f4b638',
                    padding: '1.75rem',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(244, 182, 56, 0.25)',
                    border: '1px solid #e0a328',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}>
                    <div className="leadership-profile-header" style={{ marginBottom: '1rem', borderBottom: '2px solid rgba(0, 0, 0, 0.15)', paddingBottom: '0.85rem' }}>
                      <div className="profile-text">
                        <h3 className="profile-name" style={{ color: '#000000', fontWeight: 900, fontSize: '1.5rem', margin: '0 0 0.4rem' }}>
                          Prof. (Dr.) J.D. Agarwal
                        </h3>
                        <p className="profile-designation" style={{ color: '#000000', fontWeight: 800, fontSize: '1.08rem', margin: 0, lineHeight: 1.55 }}>
                          Founder Chairman &amp; Chief Patron, IIF CCMS<br />
                          Renowned Financial Economist &amp; Senior Academician
                        </p>
                      </div>
                    </div>
                    <p style={{ fontSize: '1.12rem', color: '#000000', fontWeight: 700, lineHeight: 1.75, margin: 0 }}>
                      Dr. J.D. Agarwal is the founder Chairman &amp; Director of Indian Institute of Finance &amp; Chief Editor of <em>Finance India</em>. He is a leading economist and financial expert whose pioneering research shaped national policies.
                    </p>
                  </div>
                </div>

                <div className="rich-text-content">
                  <p>
                    In the past he has taught at Shri Ram College of Commerce (University of Delhi), Indian Institute of Technology Delhi, Ahmadu Bello University (Nigeria), and Cleveland State University (U.S.A.), and has served as a visitor's Nominee on University of Delhi and Pondicherry University.
                  </p>
                  <p>
                    He has written over <strong>18 books (authored over 5,500 pages)</strong>, edited over 100 volumes of Finance India (edited more than 30,000 pages), published more than 200 research papers, and authored more than 500 case studies and working papers. He has been supervisor of several Ph.Ds, M.Tech (systems &amp; management) dissertations, MBA &amp; M.Sc. (Finance) dissertations, and research projects by senior government officials.
                  </p>
                  <p>
                    He has lectured in more than 800 MDPs and trained more than 10,000 senior executives from government and industry; delivered more than 700 Radio/TV talks and interviews on economic issues. He has organized and participated in more than 1,500 seminars and conferences world over, either as a keynote speaker, chairman of sessions, or participant. He has assisted more than 100 Institutes/Universities globally and was invited to address conferences in more than 50 countries.
                  </p>
                  <p>
                    His students hold ministerial positions in the Government of India, State Governments, politics, judiciary, bureaucracy, the World Bank, and senior academic positions as professors and deans internationally.
                  </p>
                </div>
              </div>
            )}

            {/* 4. Board of Governors */}
            {currentTab === 'board-of-governors' && (
              <div className="tab-content-card">
                <div className="content-badge">APEX GOVERNANCE &amp; STEWARDSHIP</div>
                <h2 className="content-heading">Board of Governors</h2>

                <p className="tab-lead-desc">
                  The apex governing body responsible for setting strategic direction, institutional standards, and ensuring academic autonomy and ethical governance at IIFCCMS.
                </p>

                <div className="member-profile-photo-grid">
                  {governorMembers.length === 0 ? (
                    <div className="empty-state-box" style={{ gridColumn: '1 / -1', padding: '2rem', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', color: '#64748b' }}>
                      No Board of Governors members have been added yet.
                    </div>
                  ) : governorMembers.map((member) => {
                    const memberPhoto = member.photo || member.photoUrl || '';
                    const memberSubtitle = member.subtitle || member.designation || '';
                    return (
                      <div key={member.id || member.name} className={`member-photo-card${member.isLead ? ' primary-lead' : ''}`}>
                        <div className="member-card-header">
                          <div className="member-avatar-frame">
                            {memberPhoto ? <img src={memberPhoto} alt={member.name} /> : <Users size={28} color="#94a3b8" />}
                          </div>
                          <div className="member-meta-block">
                            <span className="member-role-badge">{member.roleBadge || member.designation || 'Governor'}</span>
                            <h3 className="member-name">{member.name}</h3>
                            <p className="member-subtitle">{memberSubtitle}</p>
                          </div>
                        </div>
                        <p className="member-desc">{member.description}</p>
                      </div>
                    );
                  })}
                </div>

                <h3 className="section-sub-title" style={{ marginTop: '2.5rem' }}>Statutory Functions &amp; Mandate</h3>
                <div className="bullet-points-grid">
                  <div className="bullet-item">
                    <span className="bullet-num">01</span>
                    <p>Formulate broad institutional policies, statutory regulatory alignment, and annual strategic academic development blueprints.</p>
                  </div>
                  <div className="bullet-item">
                    <span className="bullet-num">02</span>
                    <p>Ensure adherence to university statutes of CCS University, Meerut (NAAC A++) and the NEP 2020 curriculum guidelines.</p>
                  </div>
                  <div className="bullet-item">
                    <span className="bullet-num">03</span>
                    <p>Supervise infrastructure expansion across the 6.47-acre Greater Noida campus, digital lab resources, and library acquisitions.</p>
                  </div>
                  <div className="bullet-item">
                    <span className="bullet-num">04</span>
                    <p>Foster international institutional collaborations, corporate recruitment linkages, and student merit welfare funds.</p>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Managing Committee */}
            {currentTab === 'managing-committee' && (
              <div className="tab-content-card">
                <div className="content-badge">GOVERNANCE &amp; SECRETARIAT</div>
                <h2 className="content-heading">Managing Committee</h2>

                <p className="tab-lead-desc">
                  The executive governing body guiding institutional policies, statutory compliance, and developmental planning.
                </p>



                <div className="member-profile-photo-grid">
                  {committeeMembers.length === 0 ? (
                    <div className="empty-state-box" style={{ gridColumn: '1 / -1', padding: '2rem', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', color: '#64748b' }}>
                      No Managing Committee members have been added yet.
                    </div>
                  ) : committeeMembers.map((member) => {
                    const memberPhoto = member.photo || member.photoUrl || '';
                    const memberSubtitle = member.subtitle || member.designation || '';
                    return (
                      <div key={member.id || member.name} className={`member-photo-card${member.isLead ? ' primary-lead' : ''}`}>
                        <div className="member-card-header">
                          <div className="member-avatar-frame">
                            {memberPhoto ? <img src={memberPhoto} alt={member.name} /> : <Users size={28} color="#94a3b8" />}
                          </div>
                          <div className="member-meta-block">
                            <span className="member-role-badge">{member.roleBadge || member.designation || 'Member'}</span>
                            <h3 className="member-name">{member.name}</h3>
                            <p className="member-subtitle">{memberSubtitle}</p>
                          </div>
                        </div>
                        <p className="member-desc">{member.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. Advisory Council */}
            {currentTab === 'advisory-council' && (
              <div className="tab-content-card">
                <div className="content-badge">STRATEGIC COUNSEL</div>
                <h2 className="content-heading">Advisory Council</h2>

                <p className="tab-lead-desc">
                  Comprising distinguished leaders from industry, public governance, and international academia providing continuous strategic advice on curriculum modernization and pedagogy.
                </p>

                <div className="member-profile-photo-grid">
                  {advisoryMembers.length === 0 ? (
                    <div className="empty-state-box" style={{ gridColumn: '1 / -1', padding: '2rem', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', color: '#64748b' }}>
                      No Advisory Council members have been added yet.
                    </div>
                  ) : advisoryMembers.map((member) => {
                    const memberPhoto = member.photo || member.photoUrl || '';
                    const memberSubtitle = member.subtitle || member.designation || '';
                    return (
                      <div key={member.id || member.name} className={`member-photo-card${member.isLead ? ' primary-lead' : ''}`}>
                        <div className="member-card-header">
                          <div className="member-avatar-frame">
                            <img src={memberPhoto} alt={member.name} />
                          </div>
                          <div className="member-meta-block">
                            <span className="member-role-badge">{member.roleBadge || 'Advisory Member'}</span>
                            <h3 className="member-name">{member.name}</h3>
                            <p className="member-subtitle">{memberSubtitle}</p>
                          </div>
                        </div>
                        <p className="member-desc">
                          {member.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 7. Principal */}
            {currentTab === 'principal' && (
              <div className="tab-content-card">
                <div className="content-badge">ACADEMIC &amp; INSTITUTIONAL LEADERSHIP</div>
                <h2 className="content-heading">{principalDesk?.headline || "Principal's Desk"}</h2>

                {!principalDesk ? (
                  <div className="empty-state-box" style={{ padding: '2rem', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', color: '#64748b' }}>
                    Principal&apos;s Desk profile has not been published yet.
                  </div>
                ) : (
                  <>
                    {/* Photo Split Layout with Yellow Background Card */}
                    <div className="tab-photo-split-block" style={{ alignItems: 'stretch', marginBottom: '2rem' }}>
                      <div className="tab-photo-frame" style={{ minHeight: '280px' }}>
                        {principalDesk.photoUrl ? (
                          <img src={principalDesk.photoUrl} alt="Principal, IIFCCMS" />
                        ) : (
                          <div style={{ width: '100%', height: '100%', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9', color: '#94a3b8' }}>
                            <GraduationCap size={48} />
                          </div>
                        )}
                        <div className="tab-photo-badge">{principalDesk.badgeText || 'PRINCIPAL & PROFESSOR'}</div>
                      </div>
                      <div className="tab-split-content" style={{
                        background: '#f4b638',
                        padding: '1.75rem',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(244, 182, 56, 0.25)',
                        border: '1px solid #e0a328',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center'
                      }}>
                        <p style={{ fontSize: '1.12rem', color: '#000000', fontWeight: 700, lineHeight: 1.75, margin: 0 }}>
                          &ldquo; {principalDesk.quote} &rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="rich-text-content">
                      {(principalDesk.bodyContent || '').split('\n').filter(Boolean).map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* 8. Approvals & Affiliations */}
            {currentTab === 'approvals-affiliations' && (
              <div className="tab-content-card">
                <h2 className="ref-tab-title">Approvals &amp; Affiliations</h2>

                {approvalDocs.length === 0 ? (
                  <div className="empty-state-box" style={{ padding: '2rem', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', color: '#64748b' }}>
                    No approvals or affiliation documents have been published yet.
                  </div>
                ) : (
                  <div className="ref-download-grid-container">
                    {/* Column 1: Downloads Statutory Sanctions */}
                    <div className="ref-download-col">
                      <h3 className="ref-col-heading">Downloads Statutory Sanctions</h3>

                      <div className="ref-doc-list">
                        {approvalDocs
                          .filter(d => !d.category || !d.category.toLowerCase().includes('ccsu'))
                          .map((doc, idx) => (
                            <div key={doc.id || idx} className={`ref-doc-row ${idx % 2 === 0 ? 'shaded' : 'white'}`}>
                              <span className="ref-doc-title">{doc.title}</span>
                              <PdfDownloadBadge label={doc.title} fileUrl={doc.fileUrl} />
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Column 2: Downloads CCSU Affiliation Letter */}
                    <div className="ref-download-col">
                      <h3 className="ref-col-heading">Downloads CCSU Affiliation Letter</h3>

                      <div className="ref-doc-list">
                        {approvalDocs
                          .filter(d => d.category && d.category.toLowerCase().includes('ccsu'))
                          .map((doc, idx) => (
                            <div key={doc.id || idx} className={`ref-doc-row ${idx % 2 === 0 ? 'shaded' : 'white'}`}>
                              <span className="ref-doc-title">{doc.title}</span>
                              <PdfDownloadBadge label={doc.title} fileUrl={doc.fileUrl} />
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ marginTop: '2rem', padding: '1rem 1.25rem', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #472510', fontSize: '1.08rem', color: '#000000', fontWeight: 700, lineHeight: 1.7 }}>
                  <strong>Statutory Note:</strong> IIF College of Commerce and Management Studies (IIFCCMS) is affiliated to Chaudhary Charan Singh University, Meerut (Accredited NAAC A++ Grade). All academic circulars, enrollment records, and semester exam rosters conform directly to CCSU regulations.
                </div>
              </div>
            )}

            {/* 9. Public Disclosure */}
            {currentTab === 'public-disclosure' && (
              <div className="tab-content-card">
                <h2 className="ref-tab-title">Public Disclosure</h2>

                <div className="ref-table-container">
                  <table className="ref-disclosure-table">
                    <thead>
                      <tr>
                        <th style={{ width: '80px', textAlign: 'center' }}>Sr.No</th>
                        <th>Title</th>
                        <th style={{ width: '220px' }}>Download</th>
                      </tr>
                    </thead>
                    <tbody>
                      {disclosureDocs.length === 0 ? (
                        <tr>
                          <td colSpan={3} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                            No public disclosure documents have been published yet.
                          </td>
                        </tr>
                      ) : disclosureDocs.map((doc, idx) => (
                        <tr key={doc.id || idx}>
                          <td className="sr-no">{idx + 1}</td>
                          <td className="doc-name">{doc.title}</td>
                          <td>
                            <PdfDownloadBadge label={doc.title} fileUrl={doc.fileUrl} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ marginTop: '1.5rem', background: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '8px', borderLeft: '4px solid #472510', fontSize: '1.08rem', color: '#000000', fontWeight: 700, lineHeight: 1.7 }}>
                  <strong>Transparency Compliance:</strong> Disclosed documents are maintained by the IIFCCMS Registrar and Academic Secretariat under CCS University statutory oversight and UGC disclosure directives.
                </div>
              </div>
            )}

            {/* 10. Social Initiatives */}
            {currentTab === 'social-initiatives' && (
              <div className="tab-content-card">
                <h2 className="ref-tab-title">Social Initiatives</h2>

                {/* Top Rich Brown Lead Banner */}
                <div className="ref-social-lead-banner">
                  <p>
                    At IIF College of Commerce and Management Studies (IIFCCMS) the culture of giving back originates from the deep desire of working for the betterment of the society. The thought to serve the society is a critical mission that is at the heart of everything that it does, how it meditates and what it is. Social initiatives of the institute aim to be relevant to local, national and global contexts. Key to this approach is the faculty members and students of the institute who generously give of their time, energy, experience and talent to serve society.
                  </p>
                </div>

                {socialItems.length === 0 ? (
                  <div className="empty-state-box" style={{ padding: '2rem', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', color: '#64748b', marginTop: '1.5rem' }}>
                    No social initiatives have been added yet.
                  </div>
                ) : socialItems.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="ref-social-event-block"
                    style={idx > 0 ? { marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #e2e8f0' } : undefined}
                  >
                    <h3 className="ref-event-title">
                      {item.title}{item.date || item.eventDate ? ` - ${item.date || item.eventDate}` : ''}
                    </h3>
                    <p className="ref-event-desc">{item.description}</p>
                    {item.photoUrl && (
                      <div className="ref-photo-cards-grid">
                        <div className="ref-photo-card">
                          <div className="ref-photo-wrapper">
                            <img src={item.photoUrl} alt={item.title} />
                            <div className="ref-crest-badge">
                              <span className="crest-title">IIFCCMS</span>
                              <span className="crest-sub">GREATER NOIDA</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* 11. Councils & Committees */}
            {currentTab === 'committees' && (
              <div className="tab-content-card">
                <div className="content-badge">STATUTORY CELLS</div>
                <h2 className="content-heading">Councils and Committees</h2>

                <p className="tab-lead-desc">
                  IIF CCMS has established dedicated statutory councils, academic bodies, and student development cells ensuring disciplined governance and holistic campus life:
                </p>

                <div className="committees-grid">
                  {[
                    "Staff Council",
                    "Admissions Committee",
                    "Sports Committee",
                    "Time-Table Committees",
                    "Academic Standards Committee",
                    "Academic Supervisory Committee",
                    "Student Faculty Committee",
                    "Internal Assessment Monitoring Committee",
                    "Internal Assessment Moderation Committee",
                    "Library Committee",
                    "Computer Committee",
                    "College Discipline Committee",
                    "Placement Cell",
                    "Financial Assistance Committee (Fee Concession / Students Aid Fund / Need Based Scholarship)",
                    "Annual Day Co-Ordination Committee",
                    "Annual Day Awards Committee",
                    "College Magazine",
                    "CafÃ© Committee",
                    "College Seminar Committee",
                    "Student Faculty Exchange Program Committee",
                    "Environment and Cleanliness of College Committee",
                    "NAAC Committee",
                    "Internal Complaints Committee (ICC)",
                    "Women Development Cell (WDC)",
                    "Centre for Innovation, Incubation and Entrepreneurship (CIIE)",
                    "North-East and Himalayan Students Integration Committee",
                    "Archive Committee",
                    "Anti Ragging Committee",
                    "Anti Smoking Committee",
                    "Sexual Harassment Committee",
                    "Enabling Unit for Differently-Abled Persons",
                    "Quiz Committee",
                    "Panache - Western Dance Committee",
                    "Fine Arts Committee",
                    "Leadership, Innovation and Finance Commerce Committee",
                    "The Film and Photography Committee",
                    "Human Resource Development Committee"
                  ].map((comm, idx) => (
                    <div key={idx} className="committee-pill-card">
                      <span className="comm-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="comm-name">{comm}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 12. Contact Us */}
            {currentTab === 'contact' && (
              <div className="tab-content-card">
                <div className="content-badge">GET IN TOUCH</div>
                <h2 className="content-heading">Contact Secretariat</h2>

                <div className="contact-info-block-grid">
                  <div className="contact-detail-box">
                    <div className="box-icon"><MapPin size={22} /></div>
                    <div className="box-info">
                      <h4>Campus Address</h4>
                      <p>
                        The Principal<br />
                        IIF College of Commerce and Management Studies<br />
                        Plot No. 45A, Knowledge Park III<br />
                        Greater Noida - 201310, Delhi NCR, INDIA
                      </p>
                    </div>
                  </div>

                  <div className="contact-detail-box">
                    <div className="box-icon"><Phone size={22} /></div>
                    <div className="box-info">
                      <h4>Telephony Lines</h4>
                      <p>+91-120-2323683, 2323687</p>
                      <p>Mobile: +91-9811971002 / +91-9811537057</p>
                    </div>
                  </div>

                  <div className="contact-detail-box">
                    <div className="box-icon"><Mail size={22} /></div>
                    <div className="box-info">
                      <h4>Electronic Mail</h4>
                      <p>iifccms@gmail.com</p>
                      <p>admission@iifccms.edu.in</p>
                    </div>
                  </div>

                  <div className="contact-detail-box">
                    <div className="box-icon"><BookOpen size={22} /></div>
                    <div className="box-info">
                      <h4>Official Web URL</h4>
                      <p>www.iifccms.edu.in</p>
                      <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Affiliated to CCS University, Meerut</p>
                    </div>
                  </div>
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
