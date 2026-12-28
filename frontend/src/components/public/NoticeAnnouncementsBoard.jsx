import React, { useState } from 'react';
import { Pin, Newspaper, Landmark, Search, FileText, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  NOTICE_CATEGORIES,
  formatNoticeDate,
  noticeBadge,
  noticesForCategory,
  searchNotices
} from '../../utils/noticeUtils';

const TAB_ICONS = {
  'notice-board': <Pin size={15} />,
  'press-releases': <Newspaper size={15} />,
  'government-schemes': <Landmark size={15} />
};

/**
 * Live announcements board used both on the landing dashboard and on the
 * "News & Notifications" inner page. Data comes from /public/notices through
 * AppContext, so anything published in the admin panel appears here.
 */
export default function NoticeAnnouncementsBoard({ style }) {
  const { notices, isDataLoading, dataStatus } = useApp();
  const [activeTab, setActiveTab] = useState('notice-board');
  const [filterText, setFilterText] = useState('');

  const activeConfig = NOTICE_CATEGORIES.find(tab => tab.key === activeTab) || NOTICE_CATEGORIES[0];
  const categoryNotices = noticesForCategory(notices, activeConfig.category);
  const currentNotices = searchNotices(categoryNotices, filterText);
  const noticesLoading = isDataLoading || dataStatus?.notices === 'loading';

  return (
    <div className="announcements-main-wrapper" style={style}>
      <h2 className="announcements-top-heading">ANNOUNCEMENTS</h2>

      <div className="announcements-board-card">
        {/* Tab Navigation Header */}
        <div className="announcements-tabs-bar">
          {NOTICE_CATEGORIES.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`announcement-tab-btn ${activeTab === tab.key ? 'active' : ''}`}
              type="button"
            >
              <span className="tab-btn-icon">{TAB_ICONS[tab.key]}</span>
              <span className="tab-btn-text">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Filter / Search Sub-Bar */}
        <div className="announcements-filter-bar">
          <div className="filter-input-container">
            <Search size={15} className="filter-search-icon" />
            <input
              type="text"
              placeholder={`Search within ${activeConfig.label}...`}
              value={filterText}
              onChange={e => setFilterText(e.target.value)}
              className="announcements-filter-input"
            />
            {filterText && (
              <button
                onClick={() => setFilterText('')}
                className="filter-clear-btn"
                title="Clear search"
                type="button"
              >
                &times;
              </button>
            )}
          </div>
          <div className="filter-count-badge">
            {currentNotices.length} Notice{currentNotices.length === 1 ? '' : 's'}
          </div>
        </div>

        {/* In-Section Scrollable List Container */}
        <div className="announcements-scroll-area">
          {noticesLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', padding: '0.5rem 0' }} aria-busy="true">
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#742600' }}>Loading notices...</div>
              {[1, 2, 3].map((n) => (
                <div key={n} className="announcement-item-card" style={{ padding: '1rem' }}>
                  <div className="iif-skeleton" style={{ height: '16px', width: '68%', marginBottom: '0.55rem' }} />
                  <div className="iif-skeleton" style={{ height: '12px', width: '40%' }} />
                </div>
              ))}
            </div>
          ) : currentNotices.length === 0 ? (
            <div className="announcements-empty-state">
              {filterText
                ? `No announcements found matching "${filterText}".`
                : 'No new notices right now.'}
            </div>
          ) : (
            currentNotices.map(item => {
              const badge = noticeBadge(item);
              return (
                <div key={item.id || item.slug} className="announcement-item-card">
                  {/* Top Row: Title + Badge + Release Date + Attachment Link */}
                  <div className="announcement-header-row">
                    <div className="announcement-title-cluster">
                      <h4 className="announcement-primary-title">
                        {item.title}
                      </h4>
                      {badge && (
                        <span className="badge-new-pill">
                          {badge}
                        </span>
                      )}
                    </div>
                    <div className="announcement-header-controls">
                      <div className="announcement-release-date">
                        Release Date: {formatNoticeDate(item.publishDate)}
                      </div>
                      {item.attachmentUrl && (
                        <a
                          href={item.attachmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="announcement-portal-link-btn"
                          title="Open official attachment"
                        >
                          <ExternalLink size={13} />
                          <span>View Attachment</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Notice body */}
                  {item.content && (
                    <p
                      style={{
                        margin: '0 0.15rem 0.8rem',
                        color: '#334155',
                        fontSize: '0.88rem',
                        lineHeight: 1.6,
                        whiteSpace: 'pre-line'
                      }}
                    >
                      {item.content}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Card Footer */}
        <div className="announcements-card-footer">
          <span className="footer-status-dot" />
          <span className="footer-status-text">
            <FileText size={12} style={{ verticalAlign: '-1px', marginRight: '0.3rem' }} />
            Official College Notice Portal • Regular Updates
          </span>
        </div>
      </div>
    </div>
  );
}
