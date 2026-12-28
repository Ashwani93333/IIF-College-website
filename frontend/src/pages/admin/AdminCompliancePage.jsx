import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, Plus, Trash2, Edit3, FileText, 
  ExternalLink, Download, CheckCircle2, AlertCircle 
} from 'lucide-react';

export default function AdminCompliancePage() {
  const { 
    approvals, addApproval, updateApproval, deleteApproval,
    publicDisclosures, addPublicDisclosure, updatePublicDisclosure, deletePublicDisclosure,
    socialInitiatives, addSocialInitiative, updateSocialInitiative, deleteSocialInitiative, uploadFile
  } = useApp();

  const [activeTab, setActiveTab] = useState('approvals'); // 'approvals' | 'disclosures' | 'social'

  // Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const isCcsuApproval = (item) => {
    const c = (item?.category || '').toLowerCase();
    return c.includes('ccsu') || c.includes('university affiliation');
  };

  const normalizeApprovalCategory = (cat) => {
    const c = (cat || '').toLowerCase();
    return (c.includes('ccsu') || c.includes('university affiliation'))
      ? 'CCSU Affiliation'
      : 'AICTE Approval';
  };

  const [form, setForm] = useState({
    title: "",
    category: "AICTE Approval",
    refCode: "",
    date: new Date().toISOString().split('T')[0],
    fileUrl: "#",
    photoUrl: "",
    description: ""
  });

  const handleOpenAdd = (defaultCategory = null) => {
    setEditingItem(null);
    const category = activeTab === 'approvals'
      ? (defaultCategory || "AICTE Approval")
      : "Mandatory Statutory Compliance";
    setForm({
      title: "",
      category,
      refCode: activeTab === 'approvals'
        ? (category === 'CCSU Affiliation' ? "CCSU/AFFIL/REG" : "AICTE/APPR/REG")
        : "DOC-COMP-01",
      date: new Date().toISOString().split('T')[0],
      fileUrl: "#",
      photoUrl: "",
      description: ""
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setForm({
      title: item.title || "",
      category: activeTab === 'approvals'
        ? normalizeApprovalCategory(item.category)
        : (item.category || "Mandatory Statutory Compliance"),
      refCode: item.refCode || "",
      date: item.date || new Date().toISOString().split('T')[0],
      fileUrl: item.fileUrl || "#",
      photoUrl: item.photoUrl || "",
      description: item.description || ""
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'approvals') {
      if (editingItem) updateApproval(editingItem.id, form);
      else addApproval(form);
    } else if (activeTab === 'disclosures') {
      if (editingItem) updatePublicDisclosure(editingItem.id, form);
      else addPublicDisclosure(form);
    } else {
      if (editingItem) updateSocialInitiative(editingItem.id, form);
      else addSocialInitiative(form);
    }
    setModalOpen(false);
  };

  const aicteApprovals = (approvals || []).filter(item => !isCcsuApproval(item));
  const ccsuAffiliations = (approvals || []).filter(isCcsuApproval);
  const currentList = activeTab === 'approvals' ? approvals : publicDisclosures;

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Regulatory Approvals, Affiliations &amp; Public Disclosures CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage statutory compliance documents, CCS University affiliation orders (Item 10), and mandatory public disclosures (Item 11).
          </p>
        </div>

        <button onClick={() => handleOpenAdd()} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Add {activeTab === 'approvals' ? 'Approval Document' : activeTab === 'disclosures' ? 'Public Disclosure Entry' : 'Social Initiative'}
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid #e2e8f0', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('approvals')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'approvals' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'approvals' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          6. Approvals &amp; Affiliations ({approvals?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('disclosures')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'disclosures' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'disclosures' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          7. Mandatory Public Disclosures ({publicDisclosures?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('social')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'social' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'social' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          8. Social Initiatives ({socialInitiatives?.length || 0})
        </button>
      </div>

      {activeTab === 'social' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {(socialInitiatives || []).map(si => (
            <div key={si.id} className="data-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {si.photoUrl && (
                  <div style={{ height: '170px', overflow: 'hidden', background: '#592106' }}>
                    <img src={si.photoUrl} alt={si.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                    <span className="code-tag" style={{ fontSize: '0.72rem' }}>{si.date}</span>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button onClick={() => handleOpenEdit(si)} style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer' }}>
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete "${si.title}"?`)) deleteSocialInitiative(si.id);
                        }}
                        style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)', margin: '0.2rem 0 0.45rem' }}>{si.title}</h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{si.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : activeTab === 'approvals' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { key: 'AICTE Approval', heading: 'Downloads AICTE Approval', items: aicteApprovals, badgeBg: '#fef3c7', badgeColor: '#92400e' },
            { key: 'CCSU Affiliation', heading: 'Downloads CCSU Affiliation Letter', items: ccsuAffiliations, badgeBg: '#e0f2fe', badgeColor: '#0369a1' }
          ].map(section => (
            <div key={section.key} className="data-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderBottom: '1px solid #e2e8f0', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--primary-navy)' }}>{section.heading}</h3>
                  <span style={{ background: section.badgeBg, color: section.badgeColor, padding: '0.15rem 0.55rem', borderRadius: '999px', fontSize: '0.76rem', fontWeight: 800 }}>
                    {section.items.length}
                  </span>
                </div>
                <button
                  onClick={() => handleOpenAdd(section.key)}
                  className="btn-primary-gold"
                  style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
                >
                  <Plus size={14} /> Add {section.key}
                </button>
              </div>
              <div className="data-table-wrapper">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>Reference Code</th>
                      <th>Document Title</th>
                      <th>Issue / Verification Date</th>
                      <th>Download Link</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.items.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '1.5rem', color: '#64748b' }}>
                          No {section.key} documents uploaded yet.
                        </td>
                      </tr>
                    ) : section.items.map(item => (
                      <tr key={item.id}>
                        <td>
                          <span className="code-tag" style={{ background: '#f8fafc', border: '1px solid #cbd5e1', color: '#592106', fontWeight: 800 }}>
                            {item.refCode || "DOC-REF"}
                          </span>
                        </td>
                        <td>
                          <strong style={{ color: 'var(--primary-navy)' }}>{item.title}</strong>
                        </td>
                        <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                          {item.date}
                        </td>
                        <td>
                          <a
                            href={item.fileUrl || "#"}
                            target="_blank"
                            rel="noreferrer"
                            style={{ fontSize: '0.8rem', color: '#472510', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                          >
                            <Download size={13} /> View File
                          </a>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.4rem' }}>
                            <button
                              onClick={() => handleOpenEdit(item)}
                              style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                              title="Edit Entry"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete: "${item.title}"?`)) {
                                  deleteApproval(item.id);
                                }
                              }}
                              style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                              title="Delete Entry"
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
          ))}
        </div>
      ) : (
      /* Documents Table */
      <div className="data-card">
        <div className="data-table-wrapper">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>Reference Code</th>
                <th>Document Title</th>
                {activeTab === 'approvals' && <th>Category / Authority</th>}
                <th>Issue / Verification Date</th>
                <th>Download Link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentList.map(item => (
                <tr key={item.id}>
                  <td>
                    <span className="code-tag" style={{ background: '#f8fafc', border: '1px solid #cbd5e1', color: '#592106', fontWeight: 800 }}>
                      {item.refCode || "DOC-REF"}
                    </span>
                  </td>
                  <td>
                    <strong style={{ color: 'var(--primary-navy)' }}>{item.title}</strong>
                  </td>
                  {activeTab === 'approvals' && (
                    <td>
                      <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 700 }}>
                        {item.category || "Affiliation"}
                      </span>
                    </td>
                  )}
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {item.date}
                  </td>
                  <td>
                    <a
                      href={item.fileUrl || "#"}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: '0.8rem', color: '#472510', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                    >
                      <Download size={13} /> View File
                    </a>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        onClick={() => handleOpenEdit(item)}
                        style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                        title="Edit Entry"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete: "${item.title}"?`)) {
                            if (activeTab === 'approvals') deleteApproval(item.id);
                            else deletePublicDisclosure(item.id);
                          }
                        }}
                        style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                        title="Delete Entry"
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
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingItem ? `Edit: ${editingItem.title}` : `Add to ${activeTab === 'approvals' ? 'Approvals & Affiliations' : activeTab === 'disclosures' ? 'Public Disclosures' : 'Social Initiatives'}`}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-group">
                  <label>{activeTab === 'social' ? 'Initiative Title *' : 'Official Document Title *'}</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    placeholder={activeTab === 'social' ? "e.g. Tree Plantation Drive" : "e.g. CCSU Meerut College Affiliation Order"}
                  />
                </div>

                {activeTab === 'social' ? (
                  <>
                    <div className="form-group">
                      <label>Event Date *</label>
                      <input 
                        type="date" 
                        required
                        className="form-control"
                        value={form.date}
                        onChange={e => setForm({ ...form, date: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Upload Initiative Photograph</label>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="form-control"
                        onChange={async e => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = await uploadFile(file, 'social');
                            setForm(prev => ({ ...prev, photoUrl: url }));
                          }
                        }}
                      />
                      {form.photoUrl && (
                        <div style={{ marginTop: '0.75rem', borderRadius: '8px', overflow: 'hidden', height: '140px', border: '1px solid #cbd5e1' }}>
                          <img src={form.photoUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                      )}
                    </div>
                    <div className="form-group">
                      <label>Description *</label>
                      <textarea 
                        rows={3}
                        required
                        className="form-control"
                        value={form.description}
                        onChange={e => setForm({ ...form, description: e.target.value })}
                      />
                    </div>
                  </>
                ) : (
                  <>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Reference Code / Gazette No. *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-control"
                      value={form.refCode}
                      onChange={e => setForm({ ...form, refCode: e.target.value })}
                      placeholder="e.g. CCSU/AFFIL/REG or DOC-DISC-01"
                    />
                  </div>
                  {activeTab === 'approvals' ? (
                    <div className="form-group">
                      <label>Category *</label>
                      <select
                        className="form-control"
                        value={form.category}
                        onChange={e => setForm({ ...form, category: e.target.value })}
                      >
                        <option value="AICTE Approval">AICTE Approval</option>
                        <option value="CCSU Affiliation">CCSU Affiliation</option>
                      </select>
                    </div>
                  ) : (
                    <div className="form-group">
                      <label>Publication Date</label>
                      <input 
                        type="date" 
                        className="form-control"
                        value={form.date}
                        onChange={e => setForm({ ...form, date: e.target.value })}
                      />
                    </div>
                  )}
                </div>

                {activeTab === 'approvals' && (
                  <div className="form-group">
                    <label>Notification / Approval Date</label>
                    <input 
                      type="date" 
                      className="form-control"
                      value={form.date}
                      onChange={e => setForm({ ...form, date: e.target.value })}
                    />
                  </div>
                )}

                <div className="form-group">
                  <label>Upload Document PDF / Image File</label>
                  <input 
                    type="file" 
                    accept=".pdf,image/*" 
                    className="form-control"
                    onChange={async e => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = await uploadFile(file, 'documents');
                        setForm(prev => ({ ...prev, fileUrl: url }));
                      }
                    }}
                  />
                </div>
                  </>
                )}
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  {editingItem ? "Save Changes" : "Register Document"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
