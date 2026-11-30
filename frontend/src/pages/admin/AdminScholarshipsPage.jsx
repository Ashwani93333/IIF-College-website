import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Award, Plus, Trash2, Edit3, CheckCircle2, AlertCircle, Percent, Sparkles, Shield, DollarSign } from 'lucide-react';

export default function AdminScholarshipsPage() {
  const { scholarships, addScholarship, updateScholarship, deleteScholarship } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingScholarship, setEditingScholarship] = useState(null);

  const [form, setForm] = useState({
    schemeName: "",
    category: "Merit / Means",
    percentage: 25,
    maxBenefit: 50000,
    eligibility: "",
    requiredDocs: "Marksheet, Domicile & Caste/Income Certificate if applicable",
    description: "",
    isActive: true
  });

  const handleOpenAdd = () => {
    setEditingScholarship(null);
    setForm({
      schemeName: "",
      category: "Merit / Means",
      percentage: 25,
      maxBenefit: 50000,
      eligibility: "",
      requiredDocs: "Marksheet, Domicile & Caste/Income Certificate if applicable",
      description: "",
      isActive: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (sc) => {
    setEditingScholarship(sc);
    setForm({
      schemeName: sc.schemeName || "",
      category: sc.category || "Merit / Means",
      percentage: sc.percentage || 0,
      maxBenefit: sc.maxBenefit || 50000,
      eligibility: sc.eligibility || "",
      requiredDocs: sc.requiredDocs || "Marksheet and Income/Category Certificate",
      description: sc.description || "",
      isActive: sc.isActive !== false
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingScholarship) {
      updateScholarship(editingScholarship.id, form);
    } else {
      addScholarship(form);
    }
    setModalOpen(false);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Fees &amp; Scholarships Scheme CMS (Since 2016)
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Configure institutional scholarship schemes, merit fee waiver percentages, eligibility rules, and documentation criteria.
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Add Scholarship Scheme
        </button>
      </div>

      {/* Official Slabs Matrix Card */}
      <div className="data-card" style={{ marginBottom: '1.75rem', padding: '1.5rem', background: '#ffffff', borderLeft: '5px solid #15803d' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
          <Sparkles size={20} style={{ color: '#c59b27' }} />
          <h3 style={{ fontSize: '1.15rem', color: '#062a36', margin: 0, fontWeight: 900 }}>
            Official Institutional Fee Concession Slabs (Public Fee Calculator Matrix)
          </h3>
        </div>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
          Standard slabs applied to candidate 10+2 scores in the public concession calculator:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ background: '#f0fdf4', border: '1.5px solid #bbf7d0', padding: '1rem', borderRadius: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#166534', textTransform: 'uppercase' }}>Tier 1: High Distinction</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#15803d', margin: '0.2rem 0' }}>80% &amp; Above</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#062a36' }}>25% Tuition Waiver</div>
            <span style={{ fontSize: '0.78rem', color: '#475569' }}>Up to ₹20,000/yr benefit</span>
          </div>

          <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', padding: '1rem', borderRadius: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0369a1', textTransform: 'uppercase' }}>Tier 2: Academic Merit</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0369a1', margin: '0.2rem 0' }}>70% – 79.9%</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#062a36' }}>15% Tuition Waiver</div>
            <span style={{ fontSize: '0.78rem', color: '#475569' }}>Up to ₹12,000/yr benefit</span>
          </div>

          <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', padding: '1rem', borderRadius: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#854d0e', textTransform: 'uppercase' }}>Tier 3: Merit / Means</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#854d0e', margin: '0.2rem 0' }}>60% – 69.9%</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#062a36' }}>10% Tuition Waiver</div>
            <span style={{ fontSize: '0.78rem', color: '#475569' }}>Up to ₹8,000/yr benefit</span>
          </div>

          <div style={{ background: '#fef2f2', border: '1.5px solid #fecaca', padding: '1rem', borderRadius: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#b91c1c', textTransform: 'uppercase' }}>Base Eligibility</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#b91c1c', margin: '0.2rem 0' }}>50% (General)</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#062a36' }}>Standard Tuition</div>
            <span style={{ fontSize: '0.78rem', color: '#475569' }}>45% for SC/ST/OBC</span>
          </div>
        </div>
      </div>

      {/* Schemes Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {scholarships.map(sc => (
          <div key={sc.id} className="data-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderTop: '4px solid #15803d' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ background: '#dcfce7', color: '#166534', padding: '0.25rem 0.65rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800 }}>
                  {sc.percentage}% CONCESSION
                </span>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleOpenEdit(sc)}
                    style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                    title="Edit Scheme"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete scholarship scheme: "${sc.schemeName}"?`)) {
                        deleteScholarship(sc.id);
                      }
                    }}
                    style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                    title="Delete Scheme"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', margin: '0.2rem 0 0.5rem' }}>
                {sc.schemeName}
              </h3>

              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.5 }}>
                {sc.description}
              </p>

              <div style={{ background: '#f8fafc', padding: '0.9rem', borderRadius: '6px', border: '1px solid #e2e8f0', marginBottom: '1rem', fontSize: '0.84rem' }}>
                <div style={{ marginBottom: '0.35rem' }}>
                  <strong style={{ color: '#062a36' }}>Eligibility:</strong> {sc.eligibility}
                </div>
                <div>
                  <strong style={{ color: '#062a36' }}>Max Benefit:</strong> Upto ₹{Number(sc.maxBenefit || 50000).toLocaleString()}/-
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9', fontSize: '0.8rem' }}>
              <span style={{ color: sc.isActive !== false ? '#15803d' : '#94a3b8', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={14} /> {sc.isActive !== false ? 'Active for Admissions 2026' : 'Disabled'}
              </span>
              <button 
                onClick={() => handleOpenEdit(sc)}
                className="btn-outline-white" 
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem', color: '#062a36', borderColor: '#cbd5e1' }}
              >
                Modify
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Scholarship Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '680px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingScholarship ? "Edit Scholarship Scheme" : "Create New Scholarship Scheme"}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-group">
                  <label>Scheme Title *</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={form.schemeName}
                    onChange={e => setForm({ ...form, schemeName: e.target.value })}
                    placeholder="e.g. University & College Toppers (25% Waiver)"
                  />
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Concession Percentage (%) *</label>
                    <input 
                      type="number" 
                      min="1" 
                      max="100" 
                      required 
                      className="form-control"
                      value={form.percentage}
                      onChange={e => setForm({ ...form, percentage: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Max Benefit Cap (₹)</label>
                    <input 
                      type="number" 
                      className="form-control"
                      value={form.maxBenefit}
                      onChange={e => setForm({ ...form, maxBenefit: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      className="form-control"
                      value={form.category}
                      onChange={e => setForm({ ...form, category: e.target.value })}
                    >
                      <option value="Merit / Means">Merit / Means</option>
                      <option value="Topper / Distinction">Topper / Distinction</option>
                      <option value="Academic High Merit">Academic High Merit</option>
                      <option value="Special Category (EWS/Sports/Defence)">Special Category (EWS/Sports/Defence)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Eligibility Criteria *</label>
                  <textarea 
                    rows={2}
                    required
                    className="form-control"
                    value={form.eligibility}
                    onChange={e => setForm({ ...form, eligibility: e.target.value })}
                    placeholder="e.g. 10+2 marks > 80% or Top 5 University position or EWS family income < 2 Lakhs"
                  />
                </div>

                <div className="form-group">
                  <label>Required Documents / Proofs</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={form.requiredDocs}
                    onChange={e => setForm({ ...form, requiredDocs: e.target.value })}
                    placeholder="e.g. Class 12th Marksheet, Domicile, Income/Caste Certificate"
                  />
                </div>

                <div className="form-group">
                  <label>Scheme Description &amp; Terms</label>
                  <textarea 
                    rows={3}
                    className="form-control"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    placeholder="Detailed terms, renewal conditions, and guidelines..."
                  />
                </div>

                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input 
                    type="checkbox" 
                    id="scActive"
                    checked={form.isActive}
                    onChange={e => setForm({ ...form, isActive: e.target.checked })}
                    style={{ width: '18px', height: '18px' }}
                  />
                  <label htmlFor="scActive" style={{ margin: 0, fontWeight: 700, cursor: 'pointer' }}>
                    Active for current Academic Year 2026-27
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  {editingScholarship ? "Save Changes" : "Create Scheme"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
