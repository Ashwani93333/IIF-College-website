import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import NoticeAnnouncementsBoard from './NoticeAnnouncementsBoard';
import { ccsuLogo } from '../../assets/assetImages';
import { useApp } from '../../context/AppContext';

// Shown only when no active weblinks have been configured from the admin panel.
const DEFAULT_CCS_LINKS = [
  {
    title: "CCSU Main Official Portal",
    url: "https://www.ccsuniversity.ac.in"
  },
  {
    title: "Direct admission form CCSU",
    url: "https://www.ccsuniversity.ac.in/admission"
  },
  {
    title: "CCSU Exam Form Portal",
    url: "https://ccsuniversityweb.in/ExamForm/ExamFormLinks.aspx"
  },
  {
    title: "Online University Results Portal",
    url: "https://www.ccsuniversity.ac.in"
  }
];

export default function CombinedNoticesCcsuSection() {
  const { weblinks } = useApp();

  // Live links managed from Admin -> CCS University Weblinks CMS.
  const activeWeblinks = (weblinks || [])
    .filter(link => link && link.active !== false && link.url)
    .map(link => ({
      id: link.id,
      title: link.title,
      url: link.url,
      badge: link.badge,
      description: link.description
    }));

  const ccsLinks = activeWeblinks.length > 0 ? activeWeblinks : DEFAULT_CCS_LINKS;

  return (
    <section className="section combined-notices-ccsu-section theme-light-band" id="notices">
      {/* Anchor for CCSU weblinks navigation */}
      <div id="ccsu-weblinks" style={{ position: 'relative', top: '-80px' }} />

      <div className="container">
        {/* Centered Main Section Title */}
        <div className="landing-section-header">
          <div className="landing-section-title-wrap">
            <h2 className="landing-section-title">Official Notices &amp; University Portals</h2>
          </div>
          <p className="landing-section-subtitle">
            Stay updated with statutory CCSU circulars, examination advisories, and administrative releases
          </p>
        </div>

        <div className="combined-two-col-grid">
          {/* Left Column: Live announcements published from the admin panel */}
          <NoticeAnnouncementsBoard />

          {/* Right Column: CCSU Weblinks + Anti-Ragging Card */}
          <div className="right-stacked-column">
            <h2 className="announcements-top-heading">UNIVERSITY PORTALS &amp; COMPLIANCE</h2>

            {/* Top Card: CCS University Weblinks */}
            <div className="ccsu-weblinks-dark-card">
              <div className="ccsu-card-header">
                <div className="ccsu-header-title" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <img
                    src={ccsuLogo}
                    alt="CCS University Official Logo"
                    style={{
                      width: '36px',
                      height: '36px',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))'
                    }}
                  />
                  <h4>CCS University Weblinks</h4>
                </div>
                <p className="ccsu-header-sub">
                  Direct academic shortcuts to Chaudhary Charan Singh University, Meerut (Accredited NAAC A++):
                </p>
              </div>

              <div className="ccsu-links-buttons-stack">
                {ccsLinks.map((link, idx) => (
                  <a
                    key={link.id ?? `${link.url}-${idx}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ccsu-quick-link-btn"
                    title={link.description || link.title}
                  >
                    <span>{link.title}</span>
                    <ExternalLink size={16} className="link-ext-icon" />
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom Card: Anti-Ragging Mandatory Compliance */}
            <div className="anti-ragging-white-card">
              <div className="ragging-card-header">
                <ShieldCheck size={20} className="ragging-shield-icon" />
                <h4>Anti-Ragging Mandatory Compliance</h4>
              </div>
              <p className="ragging-card-body">
                IIFCCMS enforces a strict zero-tolerance policy towards ragging. All candidates and parents submit an anti-ragging affidavit as per UGC guidelines.
              </p>
              <div className="ragging-helpline-row">
                <span className="helpline-tag">24x7 Helpline:</span>
                <a href="tel:+919811971002" className="helpline-link">+91 98119 71002</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
