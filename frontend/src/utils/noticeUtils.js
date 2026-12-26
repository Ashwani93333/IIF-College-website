// Shared notice-board helpers. The backend exposes exactly three public
// notice categories, so the admin panel and both public surfaces use the same
// taxonomy here.

export const NOTICE_CATEGORIES = [
  { key: 'notice-board', label: 'Notice Board', category: 'Notice' },
  { key: 'press-releases', label: 'Press Releases', category: 'Press Release' },
  { key: 'government-schemes', label: 'Government Schemes', category: 'Government Schemes' }
];

export const NOTICE_CATEGORY_NAMES = NOTICE_CATEGORIES.map(item => item.category);

export function normalizeNoticeCategory(category) {
  const raw = typeof category === 'object' && category !== null
    ? category.name
    : category;
  const value = String(raw || '').trim().toLowerCase();

  if (!value) return 'Notice';
  if (value.includes('press')) return 'Press Release';
  if (value.includes('government') || value.includes('scheme') || value.includes('yojana')) {
    return 'Government Schemes';
  }
  return 'Notice';
}

export function formatNoticeDate(value) {
  if (!value) return '';
  const raw = String(value).slice(0, 10);
  const parts = raw.split('-');
  if (parts.length === 3 && parts[0] && parts[1] && parts[2]) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString('en-GB');
  }
  return String(value);
}

export function isRecentNotice(notice, days = 21) {
  const raw = notice?.publishDate || notice?.date;
  if (!raw) return false;

  const [year, month, day] = String(raw).slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return false;

  const published = new Date(year, month - 1, day);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  cutoff.setHours(0, 0, 0, 0);

  return published >= cutoff;
}

export function noticeBadge(notice) {
  if (notice?.isPinned || notice?.pinned) return 'Pinned';
  if (isRecentNotice(notice)) return 'New';
  return null;
}

export function noticesForCategory(notices, category) {
  const target = normalizeNoticeCategory(category);
  return (Array.isArray(notices) ? notices : []).filter(notice => {
    if (!notice || notice.isActive === false || notice.active === false) return false;
    return normalizeNoticeCategory(notice.category) === target;
  });
}

export function searchNotices(notices, query) {
  const value = String(query || '').trim().toLowerCase();
  if (!value) return notices;
  return notices.filter(notice => {
    const title = String(notice?.title || '').toLowerCase();
    const content = String(notice?.content || '').toLowerCase();
    const category = normalizeNoticeCategory(notice?.category).toLowerCase();
    return title.includes(value) || content.includes(value) || category.includes(value);
  });
}
