import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Pin, Trash2, Edit3, FileText, Eye, EyeOff } from 'lucide-react';
import { NOTICE_CATEGORIES, normalizeNoticeCategory } from '../../utils/noticeUtils';

const today = () => new Date().toISOString().split('T')[0];

const emptyForm = (category = 'Notice') => ({
  title: "",
  category,
  publishDate: today(),
  content: "",
  attachmentUrl: "",
  isPinned: false,
  isActive: true
});

export default function AdminNoticesPage() {
  const { notices, addNotice, updateNotice, deleteNotice, toggleNoticePin } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [form, setForm] = useState(emptyForm());

  const visibleNotices = notices
    .filter(notice => categoryFilter === 'all' || normalizeNoticeCategory(notice.category) === categoryFilter)
    .slice()
    .sort((a, b) => {
      if (!!b.isPinned !== !!a.isPinned) return b.isPinned ? 1 : -1;
      return String(b.publishDate || '').localeCompare(String(a.publishDate || ''));
    });

  const handleOpenAdd = () => {
    setEditingNotice(null);
    setForm(emptyForm());
    setModalOpen(true);
  };

  const handleOpenEdit = (notice) => {
    setEditingNotice(notice);
    setForm({
      title: notice.title || "",
      category: normalizeNoticeCategory(notice.category),
      publishDate: notice.publishDate || today(),
      content: notice.content || "",
      attachmentUrl: notice.attachmentUrl || "",
      isPinned: !!notice.isPinned,
      isActive: notice.isActive !== false
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const result = editingNotice
      ? await updateNotice(editingNotice.id, form)
      : await addNotice(form);
    setSaving(false);
    if (result) {
      setModalOpen(false);
    }
  };

  const handleToggleActive = async (notice) => {
    await updateNotice(notice.id, { ...notice, isActive: notice.isActive === false });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Official Circulars &amp; Notice Board CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Publish notices, press releases, and government schemes. Changes are saved through the backend API and appear immediately on the public portal.
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Publish New Notice
        </button>
      </div>

      <div className="data-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', padding: '0.9rem 1rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <strong style={{ fontSize: '0.85rem', color: 'var(--primary-navy)' }}>Filter by category:</strong>
            <select
              className="form-control"
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              style={{ width: 'auto', minWidth: '190px', padding: '0.45rem 0.7rem' }}
            >
              <option value="all">All categories ({notices.length})</option>
              {NOTICE_CATEGORIES.map(cat => (
                <option key={cat.key} value={cat.category}>
                  {cat.label} ({notices.filter(n => normalizeNoticeCategory(n.category) === cat.category).length})
                </option>
              ))}
            </select>
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Backend categories: Notice • Press Release • Government Schemes
          </span>
        </div>

        <div className="data-table-wrapper">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Title &amp; Excerpt</th>
                <th>Priority / Visibility</th>
                <th>Manage</th>
              </tr>
            </thead>
            <tbody>
              {visibleNotices.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    No notices in this category yet. Click “Publish New Notice” to add one.
                  </td>
                </tr>
              ) : visibleNotices.map(notice => (
                <tr key={notice.id}>
                  <td style={{ whiteSpace: 'nowrap', fontWeight: '600' }}>
                    {notice.publishDate}
                  </td>
                  <td>
                    <span style={{ background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', fontWeight: '700' }}>
                      {normalizeNoticeCategory(notice.category)}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: '700', color: 'var(--primary-navy)', marginBottom: '0.2rem' }}>
                      {notice.title}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', maxWidth: '500px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {notice.content}
                    </div>
                    {notice.attachmentUrl && (
                      <div style={{ fontSize: '0.75rem', color: '#0369a1', marginTop: '0.2rem' }}>
                        <FileText size={12} style={{ verticalAlign: '-1px' }} /> Attachment linked
                      </div>
                    )}
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'flex-start' }}>
                      <button
                        onClick={() => toggleNoticePin(notice.id)}
                        style={{
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          background: notice.isPinned ? '#fee2e2' : '#f1f5f9',
                          color: notice.isPinned ? '#b91c1c' : 'var(--text-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <Pin size={12} /> {notice.isPinned ? "Pinned" : "Standard"}
                      </button>
                      <button
                        onClick={() => handleToggleActive(notice)}
                        style={{
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.72rem',
                          fontWeight: '700',
                          background: notice.isActive === false ? '#f1f5f9' : '#dcfce7',
                          color: notice.isActive === false ? 'var(--text-muted)' : '#166534',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        {notice.isActive === false ? <EyeOff size={12} /> : <Eye size={12} />}
                        {notice.isActive === false ? "Hidden" : "Published"}
                      </button>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handleOpenEdit(notice)}
                        style={{ color: 'var(--primary-navy)', padding: '0.3rem', borderRadius: 'var(--radius-sm)', background: '#f1f5f9' }}
                        title="Edit Notice"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={async () => {
                          if (window.confirm(`Delete notice: "${notice.title}"?`)) {
                            await deleteNotice(notice.id);
                          }
                        }}
                        style={{ color: '#dc2626', padding: '0.3rem', borderRadius: 'var(--radius-sm)', background: '#fee2e2' }}
                        title="Delete Notice"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Notice Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingNotice ? "Edit Notice Circular" : "Publish New Official Notice"}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Notice Title / Subject *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="e.g. CCSU Odd Semester Examination Schedule"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Notice Category *</label>
                    <select
                      className="form-control"
                      value={form.category}
                      onChange={e => setForm({ ...form, category: e.target.value })}
                    >
                      {NOTICE_CATEGORIES.map(cat => (
                        <option key={cat.key} value={cat.category}>{cat.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Publish Date *</label>
                    <input
                      type="date"
                      required
                      className="form-control"
                      value={form.publishDate}
                      onChange={e => setForm({ ...form, publishDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Circular Content / Official Instructions *</label>
                  <textarea
                    rows="4"
                    required
                    className="form-control"
                    placeholder="Enter the official details of the notice..."
                    value={form.content}
                    onChange={e => setForm({ ...form, content: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Attachment / Official PDF or Portal URL (optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="https://... or /api/v1/public/files/documents/notice.pdf"
                    value={form.attachmentUrl}
                    onChange={e => setForm({ ...form, attachmentUrl: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginTop: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <input
                      type="checkbox"
                      id="isPinned"
                      checked={form.isPinned}
                      onChange={e => setForm({ ...form, isPinned: e.target.checked })}
                      style={{ width: '18px', height: '18px', accentColor: 'var(--primary-navy)' }}
                    />
                    <label htmlFor="isPinned" style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--primary-navy)' }}>
                      Pin as high-priority alert
                    </label>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <input
                      type="checkbox"
                      id="isActive"
                      checked={form.isActive}
                      onChange={e => setForm({ ...form, isActive: e.target.checked })}
                      style={{ width: '18px', height: '18px', accentColor: 'var(--primary-navy)' }}
                    />
                    <label htmlFor="isActive" style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--primary-navy)' }}>
                      Publish immediately on the public portal
                    </label>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-primary-gold" style={{ fontSize: '0.85rem', opacity: saving ? 0.7 : 1 }}>
                  {saving ? "Saving..." : (editingNotice ? "Save Updates" : "Publish to Portal")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
