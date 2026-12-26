import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '../components/public/Navbar';
import MarqueeAlert from '../components/public/MarqueeAlert';
import Footer from '../components/public/Footer';
import NoticeBoard from '../components/public/NoticeBoard';
import { useApp } from '../context/AppContext';
import { Calendar, Users, Tv, Bell, ChevronRight, X, Maximize2 } from 'lucide-react';

function UpdateLandscapeCard({ item, fallbackCategory, onOpen }) {
  const badgeLabel = item.category || fallbackCategory;
  return (
    <article
      className="update-landscape-card"
      onClick={() => item.photoUrl && onOpen({
        image: item.photoUrl,
        title: item.title,
        subtitle: item.subtitle,
        desc: item.description,
        category: badgeLabel,
        eventDate: item.eventDate
      })}
      style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(71, 37, 16, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        cursor: item.photoUrl ? 'pointer' : 'default',
        transition: 'transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 28px rgba(71, 37, 16, 0.14)';
        e.currentTarget.style.borderColor = '#f6c449';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(71, 37, 16, 0.08)';
        e.currentTarget.style.borderColor = '#e2e8f0';
      }}
    >
      {item.photoUrl && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            background: '#f1f2f2',
            overflow: 'hidden'
          }}
        >
          <img
            src={item.photoUrl}
            alt={item.title || 'Campus update photograph'}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              transition: 'transform 0.35s ease'
            }}
          />
          {badgeLabel && (
            <span
              style={{
                position: 'absolute',
                top: '0.75rem',
                left: '0.75rem',
                background: '#472510',
                color: '#ffcc4e',
                fontFamily: 'var(--sg-heading-font, "Open Sans", sans-serif)',
                fontSize: '0.7rem',
                fontWeight: 700,
                padding: '0.28rem 0.65rem',
                borderRadius: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)'
              }}
            >
              {badgeLabel}
            </span>
          )}
          <span
            style={{
              position: 'absolute',
              bottom: '0.65rem',
              right: '0.65rem',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(65, 27, 4, 0.78)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
            }}
            aria-hidden="true"
          >
            <Maximize2 size={14} />
          </span>
        </div>
      )}

      <div
        style={{
          padding: '1.15rem 1.25rem',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem'
        }}
      >
        {!item.photoUrl && badgeLabel && (
          <span
            style={{
              alignSelf: 'flex-start',
              background: '#f1f2f2',
              color: '#472510',
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '0.2rem 0.55rem',
              borderRadius: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}
          >
            {badgeLabel}
          </span>
        )}

        <h3
          style={{
            margin: 0,
            fontFamily: 'var(--sg-heading-font, "Open Sans", sans-serif)',
            fontSize: '1.06rem',
            fontWeight: 700,
            lineHeight: 1.35,
            color: '#472510'
          }}
        >
          {item.title}
        </h3>

        {item.subtitle && (
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--sg-heading-font, "Open Sans", sans-serif)',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: '#742600',
              lineHeight: 1.45
            }}
          >
            {item.subtitle}
          </p>
        )}

        {item.description && (
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--sg-body-font, "Lato", sans-serif)',
              fontSize: '0.9rem',
              fontWeight: 400,
              color: '#333333',
              lineHeight: 1.6
            }}
          >
            {item.description}
          </p>
        )}

        {item.eventDate && (
          <div
            style={{
              marginTop: 'auto',
              paddingTop: '0.65rem',
              borderTop: '1px solid #f1f2f2',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--sg-accent-font, "Hind", sans-serif)',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: '#808285'
            }}
          >
            <Calendar size={14} color="#a95024" />
            <span>{item.eventDate}</span>
          </div>
        )}
      </div>
    </article>
  );
}

export default function LatestUpdatesPage() {
  const { campusUpdates } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab') || 'conference';
  const currentTab = rawTab === 'conference-2022' ? 'conference' : rawTab;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const conferenceItems = (campusUpdates || []).filter(u => u.updateType === 'CONFERENCE');
  const studentActivityItems = (campusUpdates || []).filter(u => u.updateType === 'STUDENT_ACTIVITY');
  const mediaItems = (campusUpdates || []).filter(u => u.updateType === 'MEDIA_COVERAGE');

  // Close photo lightbox on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    if (selectedPhoto) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto]);

  const setTab = (tabKey) => {
    setSearchParams({ tab: tabKey });
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const tabs = [
    { key: 'conference', label: 'Conference', icon: <Calendar size={17} /> },
    { key: 'student-activities', label: 'Student Activities', icon: <Users size={17} /> },
    { key: 'media-presence', label: 'Media Presence', icon: <Tv size={17} /> },
    { key: 'news-notifications', label: 'News & Notifications', icon: <Bell size={17} /> }
  ];

  return (
    <div className="inner-page-root">
      <Navbar />
      <MarqueeAlert />

      <div className="page-hero-banner">
        <div className="container">
          <div className="hero-breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Updates</span> <span>/</span>{' '}
            <span className="active">{tabs.find(t => t.key === currentTab)?.label || 'Latest'}</span>
          </div>
          <h1 className="page-main-heading">Latest Updates &amp; Campus Chronicles</h1>
          <p className="page-sub-lead">
            Stay informed with recent conferences, student co-curricular activities, media coverages, and official college circulars.
          </p>
        </div>
      </div>

      <div className="container page-content-container">
        <div className="page-layout-grid">
          {/* Left Sidebar */}
          <aside className="page-sidebar-menu">
            <div className="sidebar-menu-card">
              <div className="sidebar-title">Updates Feed</div>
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
                <div className="pill-title">Press &amp; Media Desk</div>
                <p>Secretariat Media Cell</p>
                <a href="mailto:media@iifccms.edu.in" className="pill-phone">media@iifccms.edu.in</a>
              </div>
            </div>
          </aside>

          {/* Right Main Content */}
          <main className="page-main-content">
            {/* 1. Conference */}
            {currentTab === 'conference' && (
              <div className="tab-content-card">
                <div className="content-badge">ACADEMIC SUMMITS</div>
                <h2 className="content-heading">International Conference Proceedings</h2>
                <p className="tab-lead-desc" style={{ marginBottom: '1.5rem' }}>
                  Explore international summits, research proceedings, and academic conclaves hosted at IIF CCMS.
                </p>

                {conferenceItems.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', background: '#f1f2f2', borderRadius: '8px', color: '#475569' }}>
                    No conference proceedings have been added yet.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                    {conferenceItems.map((conf, idx) => (
                      <article
                        key={conf.id || idx}
                        style={{
                          background: '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          boxShadow: '0 4px 16px rgba(71, 37, 16, 0.08)'
                        }}
                      >
                        {conf.photoUrl && (
                          <div
                            onClick={() => setSelectedPhoto({
                              image: conf.photoUrl,
                              title: conf.title,
                              subtitle: conf.subtitle,
                              desc: conf.description,
                              category: conf.category || 'ACADEMIC SUMMITS',
                              eventDate: conf.eventDate
                            })}
                            style={{
                              position: 'relative',
                              width: '100%',
                              aspectRatio: '16 / 9',
                              background: '#f1f2f2',
                              overflow: 'hidden',
                              cursor: 'pointer'
                            }}
                          >
                            <img
                              src={conf.photoUrl}
                              alt={conf.title || 'International Conference'}
                              loading="lazy"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center',
                                display: 'block'
                              }}
                            />
                            <span
                              style={{
                                position: 'absolute',
                                top: '0.9rem',
                                left: '0.9rem',
                                background: '#472510',
                                color: '#ffcc4e',
                                fontFamily: 'var(--sg-heading-font, "Open Sans", sans-serif)',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '0.3rem 0.7rem',
                                borderRadius: '4px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)'
                              }}
                            >
                              {conf.category || 'ACADEMIC SUMMITS'}
                            </span>
                            <span
                              style={{
                                position: 'absolute',
                                bottom: '0.85rem',
                                right: '0.85rem',
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                background: 'rgba(65, 27, 4, 0.8)',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                              aria-hidden="true"
                            >
                              <Maximize2 size={16} />
                            </span>
                          </div>
                        )}

                        <div style={{ padding: '1.35rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: '#472510', lineHeight: 1.35 }}>
                            {conf.title}
                          </h3>
                          {conf.subtitle && (
                            <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 600, color: '#742600' }}>
                              {conf.subtitle}
                            </p>
                          )}
                          {conf.description && (
                            <p style={{ margin: 0, fontSize: '0.95rem', color: '#333333', lineHeight: 1.65 }}>
                              {conf.description}
                            </p>
                          )}
                          {conf.eventDate && (
                            <div
                              style={{
                                marginTop: '0.35rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                color: '#808285'
                              }}
                            >
                              <Calendar size={14} color="#a95024" />
                              <span>{conf.eventDate}</span>
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. Student Activities */}
            {currentTab === 'student-activities' && (
              <div className="tab-content-card">
                <div className="content-badge">CAMPUS VITALITY &amp; YOUTH LIFE</div>
                <h2 className="content-heading">Student Activities &amp; Campus Events</h2>
                <p className="tab-lead-desc" style={{ marginBottom: '1.5rem' }}>
                  A visual showcase of student development, cultural celebrations, academic symposia, and vibrant campus life at IIF CCMS.
                </p>

                {studentActivityItems.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', background: '#f1f2f2', borderRadius: '8px', color: '#475569' }}>
                    No student activities have been added yet.
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
                      gap: '1.5rem'
                    }}
                  >
                    {studentActivityItems.map((act, idx) => (
                      <UpdateLandscapeCard
                        key={act.id || idx}
                        item={act}
                        fallbackCategory="STUDENT ACTIVITY"
                        onOpen={setSelectedPhoto}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. Media Presence */}
            {currentTab === 'media-presence' && (
              <div className="tab-content-card">
                <div className="content-badge">PRESS &amp; BROADCAST COVERAGE</div>
                <h2 className="content-heading">Media Presence &amp; Public Coverage</h2>
                <p className="tab-lead-desc" style={{ marginBottom: '1.5rem' }}>
                  Highlights of IIF CCMS intellectual contributions, faculty interviews on national television, and press coverage.
                </p>

                {mediaItems.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', background: '#f1f2f2', borderRadius: '8px', color: '#475569' }}>
                    No media coverage items have been added yet.
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
                      gap: '1.5rem'
                    }}
                  >
                    {mediaItems.map((m, mIdx) => (
                      <UpdateLandscapeCard
                        key={m.id || mIdx}
                        item={m}
                        fallbackCategory="PRESS & BROADCAST"
                        onOpen={setSelectedPhoto}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. News and Notification */}
            {currentTab === 'news-notifications' && (
              <div className="tab-content-card">
                <div className="content-badge">OFFICIAL CIRCULARS &amp; NOTICES</div>
                <h2 className="content-heading">News &amp; Notifications</h2>
                <p className="tab-lead-desc" style={{ marginBottom: '1.5rem' }}>
                  Official administrative circulars, semester examination datesheets, admission notices, and government scholarship notifications issued by IIF CCMS and Chaudhary Charan Singh University (CCSU).
                </p>
                <NoticeBoard />
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Shared Lightbox Modal for Conference, Student Activity & Media Photos */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 10, 6, 0.92)',
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            cursor: 'pointer'
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPhoto(null);
            }}
            style={{
              position: 'fixed',
              top: '1.5rem',
              right: '1.5rem',
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              color: '#ffffff',
              cursor: 'pointer',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000000
            }}
            aria-label="Close photo"
          >
            <X size={24} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '1040px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'default'
            }}
          >
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title || 'Preview'}
              style={{
                maxWidth: '100%',
                maxHeight: '72vh',
                objectFit: 'contain',
                borderRadius: '10px',
                boxShadow: '0 16px 48px rgba(0, 0, 0, 0.65)',
                background: '#111111'
              }}
            />

            <div style={{ marginTop: '1rem', textAlign: 'center', maxWidth: '820px', color: '#ffffff' }}>
              {selectedPhoto.category && (
                <span
                  style={{
                    display: 'inline-block',
                    background: '#ffcc4e',
                    color: '#472510',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    textTransform: 'uppercase',
                    marginBottom: '0.45rem'
                  }}
                >
                  {selectedPhoto.category}
                </span>
              )}
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff' }}>
                {selectedPhoto.title}
              </div>
              {selectedPhoto.subtitle && (
                <div style={{ fontSize: '0.9rem', color: '#ffcc3f', marginTop: '0.25rem', fontWeight: 600 }}>
                  {selectedPhoto.subtitle}
                </div>
              )}
              {selectedPhoto.desc && (
                <div style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.9)', marginTop: '0.35rem', lineHeight: 1.55 }}>
                  {selectedPhoto.desc}
                </div>
              )}
              {selectedPhoto.eventDate && (
                <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.35rem' }}>
                  {selectedPhoto.eventDate}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
