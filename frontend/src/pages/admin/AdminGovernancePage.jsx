import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, Plus, Trash2, Edit3, User, 
  Upload, CheckCircle2, Shield, Award 
} from 'lucide-react';

export default function AdminGovernancePage() {
  const { 
    governors, addGovernor, updateGovernor, deleteGovernor,
    managingCommittee, addCommitteeMember, updateCommitteeMember, deleteCommitteeMember,
    advisoryCouncil, addAdvisoryMember, updateAdvisoryMember, deleteAdvisoryMember,
    principalDesk, updatePrincipalDesk
  } = useApp();

  const [activeTab, setActiveTab] = useState('governors'); // 'governors' | 'committee' | 'advisory' | 'principal'
  const [principalForm, setPrincipalForm] = useState(principalDesk || {
    badgeText: "PRINCIPAL & PROFESSOR",
    headline: "Principal's Desk",
    photoUrl: "",
    quote: "",
    bodyContent: ""
  });

  // Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [form, setForm] = useState({
    name: "",
    designation: "",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    description: ""
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setForm({
      name: "",
      designation: activeTab === 'governors' ? "Member, Board of Governors" : activeTab === 'committee' ? "Member, Managing Committee" : "Senior Academic Advisor",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      description: ""
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setForm({
      name: item.name || "",
      designation: item.designation || "",
      photo: item.photo || item.photoUrl || "",
      description: item.description || ""
    });
    setModalOpen(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setForm(prev => ({ ...prev, photo: uploadEvent.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'governors') {
      if (editingItem) updateGovernor(editingItem.id, form);
      else addGovernor(form);
    } else if (activeTab === 'committee') {
      if (editingItem) updateCommitteeMember(editingItem.id, form);
      else addCommitteeMember(form);
    } else {
      if (editingItem) updateAdvisoryMember(editingItem.id, form);
      else addAdvisoryMember(form);
    }
    setModalOpen(false);
  };

  const currentList = 
    activeTab === 'governors' ? governors :
    activeTab === 'committee' ? managingCommittee :
    advisoryCouncil;

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Institutional Governance &amp; Apex Leadership CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Maintain the official rosters for the Board of Governors (Item 7), Managing Committee (Item 8), and Academic Advisory Council (Item 9).
          </p>
        </div>

        {activeTab !== 'principal' && (
          <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
            <Plus size={16} /> Add Member to {activeTab === 'governors' ? 'Board' : activeTab === 'committee' ? 'Committee' : 'Council'}
          </button>
        )}
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid #e2e8f0', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('governors')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'governors' ? '3px solid #dfb235' : '3px solid transparent',
            color: activeTab === 'governors' ? '#062a36' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          1. Board of Governors ({governors?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('committee')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'committee' ? '3px solid #dfb235' : '3px solid transparent',
            color: activeTab === 'committee' ? '#062a36' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          2. Managing Committee ({managingCommittee?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('advisory')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'advisory' ? '3px solid #dfb235' : '3px solid transparent',
            color: activeTab === 'advisory' ? '#062a36' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          3. Advisory Council ({advisoryCouncil?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('principal')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'principal' ? '3px solid #dfb235' : '3px solid transparent',
            color: activeTab === 'principal' ? '#062a36' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          4. Principal&apos;s Desk
        </button>
      </div>

      {/* Principal's Desk Form */}
      {activeTab === 'principal' ? (
        <div className="data-card" style={{ padding: '1.75rem', maxWidth: '820px' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1rem' }}>
            Principal&apos;s Desk Content &amp; Photograph
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updatePrincipalDesk(principalForm);
            }}
          >
            <div className="form-grid-2">
              <div className="form-group">
                <label>Badge Label</label>
                <input
                  type="text"
                  className="form-control"
                  value={principalForm.badgeText}
                  onChange={(e) => setPrincipalForm({ ...principalForm, badgeText: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Section Headline</label>
                <input
                  type="text"
                  className="form-control"
                  value={principalForm.headline}
                  onChange={(e) => setPrincipalForm({ ...principalForm, headline: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Upload Principal&apos;s Desk Photograph</label>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                {principalForm.photoUrl && (
                  <img
                    src={principalForm.photoUrl}
                    alt="Principal Preview"
                    style={{ width: '90px', height: '90px', borderRadius: '8px', objectFit: 'cover', border: '1.5px solid #cbd5e1' }}
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => setPrincipalForm((prev) => ({ ...prev, photoUrl: ev.target.result }));
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Welcome Quote (Yellow Highlight Card)</label>
              <textarea
                rows={3}
                className="form-control"
                value={principalForm.quote}
                onChange={(e) => setPrincipalForm({ ...principalForm, quote: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Institutional Message Body</label>
              <textarea
                rows={6}
                className="form-control"
                value={principalForm.bodyContent}
                onChange={(e) => setPrincipalForm({ ...principalForm, bodyContent: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.9rem', padding: '0.65rem 1.35rem' }}>
              <CheckCircle2 size={16} /> Save Principal&apos;s Desk
            </button>
          </form>
        </div>
      ) : (
      /* Members Grid */
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {currentList.map(item => (
          <div key={item.id} className="data-card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.85rem' }}>
                <img 
                  src={item.photo || item.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"} 
                  alt={item.name} 
                  style={{ width: '75px', height: '85px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0, border: '1.5px solid #cbd5e1' }}
                />
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ fontSize: '1.08rem', color: 'var(--primary-navy)', margin: '0 0 0.2rem' }}>
                      {item.name}
                    </h4>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button 
                        onClick={() => handleOpenEdit(item)}
                        style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                        title="Edit Member"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm(`Remove ${item.name}?`)) {
                            if (activeTab === 'governors') deleteGovernor(item.id);
                            else if (activeTab === 'committee') deleteCommitteeMember(item.id);
                            else deleteAdvisoryMember(item.id);
                          }
                        }}
                        style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                        title="Remove Member"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.84rem', color: '#b45309', fontWeight: '800' }}>
                    {item.designation}
                  </div>
                </div>
              </div>

              {item.description && (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                  {item.description}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9', marginTop: '0.85rem' }}>
              <button 
                onClick={() => handleOpenEdit(item)}
                className="btn-outline-white" 
                style={{ padding: '0.3rem 0.65rem', fontSize: '0.76rem', color: '#062a36', borderColor: '#cbd5e1' }}
              >
                Edit Member Details
              </button>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingItem ? `Edit: ${editingItem.name}` : `Add New Member to ${activeTab === 'governors' ? 'Board of Governors' : activeTab === 'committee' ? 'Managing Committee' : 'Advisory Council'}`}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-group">
                  <label>Full Name &amp; Academic Honors *</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Prof. (Dr.) J. D. Agarwal"
                  />
                </div>

                <div className="form-group">
                  <label>Official Role / Governance Title *</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={form.designation}
                    onChange={e => setForm({ ...form, designation: e.target.value })}
                    placeholder="e.g. Founder Chairman & Chief Mentor or Senior Governor"
                  />
                </div>

                {/* Photo Upload & Preview */}
                <div className="form-group">
                  <label>Upload Member Photograph</label>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img 
                      src={form.photo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"} 
                      alt="Preview" 
                      style={{ width: '65px', height: '75px', borderRadius: '6px', objectFit: 'cover', border: '1.5px solid #cbd5e1' }}
                    />
                    <div style={{ flexGrow: 1 }}>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileUpload} 
                        className="form-control"
                        style={{ fontSize: '0.82rem' }}
                      />
                      <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
                        Select a local JPG, PNG, or WebP image file.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Profile Biography &amp; Institutional Contribution</label>
                  <textarea 
                    rows={3} 
                    className="form-control"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    placeholder="Brief background on organizational leadership, academic books, former directorships..."
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  {editingItem ? "Save Changes" : "Add Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
