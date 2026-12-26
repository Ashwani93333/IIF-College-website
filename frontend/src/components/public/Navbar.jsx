import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  Phone, Mail, Award, BookOpen, ExternalLink, Menu, X,
  Lock, User, MessageCircle, ChevronRight, ChevronDown, Share2,
  Sparkles, CheckCircle2, Building2, Send, FileText, ArrowRight
} from 'lucide-react';
import { iifccmsLogo, ccsuLogo } from '../../assets/assetImages';

export const GOOGLE_REGISTRATION_FORM_URL = "/application-form";

export default function Navbar() {
  const { settings, fontSizeIndex, increaseFontSize, resetFontSize, decreaseFontSize } = useApp();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navigateTo = (path, tab) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    if (tab) {
      navigate(`${path}?tab=${tab}`);
    } else {
      navigate(path);
    }
  };

  const menuConfig = [
    {
      label: "ABOUT US",
      path: "/about",
      isMega: true,
      columns: [
        {
          items: [
            { label: "History", tab: "history" },
            { label: "Vision & Mission", tab: "vision-mission" },
            { label: "Chairman & Founder", tab: "chairman" },
            { label: "Board of Governors", tab: "board-of-governors" }
          ]
        },
        {
          items: [
            { label: "Managing Committee", tab: "managing-committee" },
            { label: "Advisory Council", tab: "advisory-council" },
            { label: "Principal", tab: "principal" },
            { label: "Approvals & Affiliations", tab: "approvals-affiliations" }
          ]
        },
        {
          items: [
            { label: "Public Disclosure", tab: "public-disclosure" },
            { label: "Social Initiatives", tab: "social-initiatives" },
            { label: "Councils & Committees", tab: "committees" },
            { label: "Contact Us", tab: "contact" }
          ]
        }
      ]
    },
    {
      label: "COURSES",
      path: "/courses",
      items: [
        { label: "B.Com.", tab: "bcom" },
        { label: "B.B.A.", tab: "bba" },
        { label: "B.A.", tab: "ba" }
      ]
    },
    {
      label: "ADMISSIONS",
      path: "/admissions",
      items: [
        { label: "Registration Process", tab: "registration" },
        { label: "Admission Notice", tab: "notice" },
        { label: "Information Brochure", tab: "brochure" },
        { label: "IIFCCMS Presentation", tab: "presentation" },
        { label: "Apply Online (Application Form)", path: "/application-form" },
        { label: "Fees", tab: "fees" },
        { label: "How to pay fee ?", tab: "fee-payment" },
        { label: "Document Required", tab: "documents" },
        { label: "Student Speak", tab: "student-speak" }
      ]
    },
    {
      label: "INFRASTRUCTURE & FACILITIES",
      path: "/facilities",
      items: [
        { label: "Campus Tour (YouTube)", tab: "campus-tour" },
        { label: "Classrooms", tab: "classrooms" },
        { label: "Library", tab: "library" },
        { label: "Computer Centre", tab: "computer-centre" },
        { label: "Facilities", tab: "facilities" },
        { label: "Photo Gallery", tab: "photo-gallery" }
      ]
    },
    {
      label: "FACULTY",
      path: "/faculty",
      items: [
        { label: "Faculty Directory", tab: "directory" },
        { label: "Research & Contributions", tab: "research" },
        { label: "Academic Councils", tab: "councils" }
      ]
    },
    {
      label: "PLACEMENTS",
      path: "/placements",
      items: [
        { label: "Placement Highlights", tab: "highlights" }
      ]
    },
    {
      label: "LATEST UPDATES",
      path: "/latest-updates",
      items: [
        { label: "Conference", tab: "conference" },
        { label: "Student Activities", tab: "student-activities" },
        { label: "Media Presence", tab: "media-presence" },
        { label: "News and Notifications", tab: "news-notifications" }
      ]
    },
    {
      label: "CCS UNIVERSITY WEBLINKS",
      path: "/ccsu-weblinks",
      items: [
        { label: "About CCS University", tab: "about-ccsu" },
        { label: "University Web Links & Portals", tab: "weblinks" }
      ]
    }
  ];

  const handleDropdownToggle = (e, item) => {
    e.stopPropagation();
    if (mobileMenuOpen || window.innerWidth <= 1024) {
      setActiveDropdown(prev => prev === item.label ? null : item.label);
    } else {
      const defaultTab = item.isMega
        ? item.columns?.[0]?.items?.[0]?.tab
        : item.items?.[0]?.tab;
      const defaultPath = item.isMega
        ? (item.columns?.[0]?.items?.[0]?.path || item.path)
        : (item.items?.[0]?.path || item.path);
      navigateTo(defaultPath, defaultTab);
    }
  };

  return (
    <>
      <header className="header-master-wrapper">
      {/* 1. Top Utility Bar */}
      <div className="glb-top-utility-bar">
        <div className="container glb-top-container">
          <div className="glb-top-left">
            <span className="glb-college-code">
              COLLEGE CODE - 472/454
            </span>
            <span className="divider">|</span>
            <Link to="/latest-updates?tab=student-activities" className="glb-top-link">Student Corner</Link>
            <span className="divider">|</span>
            <Link to="/about?tab=public-disclosure" className="glb-top-link">Public Disclosure</Link>
            <span className="divider">|</span>
            <Link to="/facilities?tab=campus-tour" className="glb-top-link">Campus Tour</Link>
            <span className="divider">|</span>
            <Link to="/latest-updates?tab=media-presence" className="glb-top-link">Media</Link>
          </div>

          <div className="glb-top-right">
            {/* Highlighted Yellow/Amber Helpline Box */}
            <div className="glb-helpline-box">
              <span className="helpline-label">HELPLINE NO.</span>
              <a href={`tel:${settings.phonePrimary}`} className="helpline-num">
                {settings.phonePrimary}
              </a>
            </div>

            {/* Social Share / Contact Link */}
            <Link
              to="/about?tab=contact"
              className="glb-top-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
            >
              <Share2 size={12} /> Follow Us
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Brand Header */}
      <div className="glb-main-brand-header">
        <div className="container glb-brand-container">
          <Link to="/" className="brand-identity">
            <img
              src={iifccmsLogo}
              alt="IIFCCMS Official College Logo"
              className="brand-crest-img"
              style={{
                height: '84px',
                width: 'auto',
                maxWidth: '92px',
                objectFit: 'contain',
                display: 'block',
                flexShrink: 0
              }}
            />
            <div className="brand-title-group">
              <h1 className="glb-brand-title">IIF College of Commerce &amp; Management Studies</h1>
              <div className="brand-hindi-name" lang="hi">
                आई.आई.एफ. कॉलेज ऑफ कॉमर्स एंड मैनेजमेंट स्टडीज
              </div>
              <div className="brand-trust-meta">
                Affiliated to Chaudhary Charan Singh University, Meerut (UGC Category-1 NAAC A++).
              </div>
            </div>
          </Link>

          <div className="glb-header-right-badges">
            <a
              href="https://www.ccsuniversity.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="glb-badge-item glb-badge-link"
              title="Visit Chaudhary Charan Singh University Meerut Official Website"
            >
              <div className="badge-icon-box">
                <img
                  src={ccsuLogo}
                  alt="Chaudhary Charan Singh University Meerut Official Logo"
                  style={{
                    height: '84px',
                    width: 'auto',
                    maxWidth: '92px',
                    objectFit: 'contain',
                    display: 'block'
                  }}
                />
              </div>
              <div className="badge-text">
                <span className="sup">Govt. University Degree</span>
                <span className="main">CCSU MEERUT • NAAC A++</span>
              </div>
            </a>

            {/* Direct Application Link */}
            <Link
              to="/application-form"
              className="glb-admission-highlight-badge"
              title="Click to Apply Online via Official Application Form"
            >
              <div className="admission-pulse-dot" />
              <div className="badge-icon admission-badge-icon">
                <Sparkles size={18} />
              </div>
              <div className="badge-text">
                <span className="sup-highlight">CURRENT SESSION</span>
                <span className="main-highlight">ADMISSION OPEN</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
      </header>

      {/* 3. Primary Navigation Bar with Dynamic Hover Dropdowns (Locked on Scroll) */}
      <nav className="glb-navbar">
        <div className="container glb-nav-inner">
          <div className="glb-mobile-nav-toggle-wrap">
            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Admission Open Highlight Link */}
            <Link
              to="/application-form"
              className="glb-mobile-admission-pill"
            >
              <Sparkles size={13} /> Admission Open
            </Link>
          </div>

          <ul className={`glb-nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            {menuConfig.map((item, idx) => (
              <li
                key={idx}
                className={`nav-item-has-dropdown ${item.isMega ? 'has-mega-menu' : ''}`}
                onMouseEnter={() => {
                  if (window.innerWidth > 1024) setActiveDropdown(item.label);
                }}
                onMouseLeave={() => {
                  if (window.innerWidth > 1024) setActiveDropdown(null);
                }}
              >
                <div
                  className="glb-nav-link dropdown-parent"
                  onClick={(e) => handleDropdownToggle(e, item)}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={14} className="dropdown-caret" />
                </div>

                {/* Dropdown Menu Overlay: Multi-column Mega Menu or Standard Menu */}
                {item.isMega ? (
                  <div className={`nav-dropdown-menu nav-mega-dropdown ${activeDropdown === item.label ? 'show' : ''}`}>
                    <div className="mega-dropdown-grid">
                      {item.columns.map((col, cIdx) => (
                        <div key={cIdx} className="mega-col">
                          {col.title && (
                            <div className={`mega-col-title ${col.isHighlighted ? 'highlighted-title' : ''}`}>
                              {col.title}
                            </div>
                          )}
                          <ul className="mega-col-list">
                            {col.items.map((sub, sIdx) => (
                              <li key={sIdx} className="nav-dropdown-item">
                                {sub.path ? (
                                  <Link
                                    to={sub.path}
                                    onClick={() => {
                                      setMobileMenuOpen(false);
                                      setActiveDropdown(null);
                                    }}
                                    className="dropdown-link-btn"
                                    style={{ textDecoration: 'none' }}
                                  >
                                    <span className="sub-label">{sub.label}</span>
                                    <ChevronRight size={14} className="sub-arrow" />
                                  </Link>
                                ) : (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigateTo(item.path, sub.tab);
                                    }}
                                    className="dropdown-link-btn"
                                  >
                                    <span className="sub-label">{sub.label}</span>
                                    <ChevronRight size={14} className="sub-arrow" />
                                  </button>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <ul className={`nav-dropdown-menu ${activeDropdown === item.label ? 'show' : ''}`}>
                    {item.items.map((sub, sIdx) => (
                      <li key={sIdx} className="nav-dropdown-item">
                        {sub.externalUrl ? (
                          <a
                            href={sub.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setActiveDropdown(null);
                            }}
                            className="dropdown-link-btn"
                            style={{ textDecoration: 'none' }}
                          >
                            <span className="sub-label">{sub.label}</span>
                            <ExternalLink size={14} className="sub-arrow" />
                          </a>
                        ) : sub.path ? (
                          <Link
                            to={sub.path}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setActiveDropdown(null);
                            }}
                            className="dropdown-link-btn"
                            style={{ textDecoration: 'none' }}
                          >
                            <span className="sub-label">{sub.label}</span>
                            <ChevronRight size={14} className="sub-arrow" />
                          </Link>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigateTo(item.path, sub.tab);
                            }}
                            className="dropdown-link-btn"
                          >
                            <span className="sub-label">{sub.label}</span>
                            <ChevronRight size={14} className="sub-arrow" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className="glb-nav-actions">
            {/* Direct Link for APPLY ONLINE */}
            <Link
              to="/application-form"
              className="glb-btn-apply-now"
              style={{ textDecoration: 'none' }}
            >
              APPLY ONLINE
            </Link>
          </div>
        </div>
      </nav>

      {/* Floating Accessibility Font Resizer (A+, A, A-) Matching Reference Benchmark */}
      <aside className="glb-floating-font-resizer" aria-label="Text Size Controls">
        <button
          type="button"
          onClick={increaseFontSize}
          className={`font-size-btn btn-a-plus ${fontSizeIndex > 2 ? 'active' : ''}`}
          title="Increase text font size (A+)"
          aria-label="Increase text font size (A+)"
        >
          A+
        </button>
        <button
          type="button"
          onClick={resetFontSize}
          className={`font-size-btn btn-a-normal ${fontSizeIndex === 2 ? 'active' : ''}`}
          title="Reset text font size to normal (A)"
          aria-label="Reset text font size to normal (A)"
        >
          A
        </button>
        <button
          type="button"
          onClick={decreaseFontSize}
          className={`font-size-btn btn-a-minus ${fontSizeIndex < 2 ? 'active' : ''}`}
          title="Decrease text font size (A-)"
          aria-label="Decrease text font size (A-)"
        >
          A-
        </button>
      </aside>

      {/* 4. Sticky Vertical Right Side Tab */}
      <Link
        to="/application-form"
        className="sticky-vertical-enquiry-tab"
        style={{ textDecoration: 'none' }}
        title="Open Online Application Form"
      >
        <span>ADMISSION DESK</span>
        <ChevronRight size={14} style={{ display: 'inline', marginLeft: '2px' }} />
      </Link>

      {/* 5. Floating WhatsApp Button (Bottom-Left) */}
      <a
        href="https://wa.me/919811971002?text=Hello%20IIFCCMS%20Admissions%20Desk%2C%20I%20would%20like%20details%20regarding%20courses%20and%20admissions."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-widget"
        title="Chat with Admission Counselor on WhatsApp"
      >
        <div className="whatsapp-icon-circle">
          <MessageCircle size={20} />
        </div>
        <span className="whatsapp-text">Send Via WhatsApp</span>
      </a>
    </>
  );
}
