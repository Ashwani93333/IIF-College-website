import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, Download, Eye, Phone, Mail, CheckCircle2, 
  Clock, AlertCircle, Trash2, Edit3, Filter, UserCheck, 
  MapPin, Calendar, FileText, Award 
} from 'lucide-react';

export default function AdminAdmissionsPage() {
  const { applications, courses, updateApplicationStatus } = useApp();

  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [inspectingApp, setInspectingApp] = useState(null);

  // Counselor Note & Status Form in Modal
  const [editStatus, setEditStatus] = useState("SUBMITTED");
  const [editNotes, setEditNotes] = useState("");

  const handleOpenInspect = (app) => {
    setInspectingApp(app);
    setEditStatus(app.status || "SUBMITTED");
    setEditNotes(app.counselorNotes || "");
  };

  const handleSaveStatusAndNotes = (e) => {
    e.preventDefault();
    if (inspectingApp) {
      updateApplicationStatus(inspectingApp.id, editStatus, editNotes);
      setInspectingApp({
        ...inspectingApp,
        status: editStatus,
        counselorNotes: editNotes
      });
    }
  };

  // Filtered List
  const filteredApps = applications.filter(app => {
    const s = search.toLowerCase();
    const matchesSearch = 
      (app.fullName || "").toLowerCase().includes(s) ||
      (app.applicationId || "").toLowerCase().includes(s) ||
      (app.phone || "").includes(s) ||
      (app.email || "").toLowerCase().includes(s) ||
      (app.parentName || "").toLowerCase().includes(s);

    const matchesCourse = filterCourse === "All" || (app.courseCode || app.programme) === filterCourse;
    const matchesStatus = filterStatus === "All" || (app.status || "SUBMITTED") === filterStatus;

    return matchesSearch && matchesCourse && matchesStatus;
  });

  // Export to CSV
  const handleExportCSV = () => {
    const headers = [
      "Application ID", "Status", "Candidate Name", "Gender", "Category", 
      "Course", "12th Board", "12th %", "Scholarship Tier", "Phone", 
      "Email", "Parent Name", "City", "State", "Submitted At", "Counselor Notes"
    ];
    const rows = filteredApps.map(a => [
      a.applicationId,
      a.status || "SUBMITTED",
      `"${a.fullName || ''}"`,
      a.gender || '',
      a.category || '',
      a.courseCode || a.programme || '',
      `"${a.twelfthBoard || ''}"`,
      a.twelfthPercentage || '',
      `"${a.scholarshipTier || 'Standard'}"`,
      a.phone || '',
      a.email || '',
      `"${a.parentName || ''}"`,
      `"${a.city || ''}"`,
      `"${a.state || ''}"`,
      `"${a.submittedAt || ''}"`,
      `"${(a.counselorNotes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `IIFCCMS_Admissions_Roster_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ADMITTED':
        return <span style={{ background: '#dcfce7', color: '#15803d', padding: '0.25rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800 }}>ADMITTED</span>;
      case 'VERIFIED':
        return <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.25rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800 }}>VERIFIED</span>;
      case 'COUNSELING':
        return <span style={{ background: '#fef3c7', color: '#92400e', padding: '0.25rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800 }}>IN COUNSELING</span>;
      case 'REJECTED':
        return <span style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.25rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800 }}>REJECTED</span>;
      default:
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.25rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800 }}>SUBMITTED</span>;
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Admissions Secretariat &amp; Applications CRM
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Inspect candidate submissions from the public portal, verify marks &amp; certificates, assign scholarship concessions, and update admission status.
          </p>
        </div>

        <button onClick={handleExportCSV} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Download size={16} /> Export Applications to CSV ({filteredApps.length})
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="data-card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Search Records
            </label>
            <div style={{ position: 'relative', marginTop: '0.35rem' }}>
              <input 
                type="text" 
                placeholder="Name, App ID, Phone, Email..." 
                className="form-control"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: '2.2rem' }}
              />
              <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Filter by Course
            </label>
            <select 
              className="form-control" 
              style={{ marginTop: '0.35rem' }}
              value={filterCourse}
              onChange={e => setFilterCourse(e.target.value)}
            >
              <option value="All">All Courses (BBA, B.Com, B.A.)</option>
              <option value="BBA">Bachelor of Business Administration (BBA)</option>
              <option value="B.Com">Bachelor of Commerce (B.Com)</option>
              <option value="B.A.">Bachelor of Arts (B.A.)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Filter by Status
            </label>
            <select 
              className="form-control" 
              style={{ marginTop: '0.35rem' }}
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="VERIFIED">Verified</option>
              <option value="COUNSELING">In Counseling</option>
              <option value="ADMITTED">Admitted</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Applications Table */}
      <div className="data-card">
        <div className="data-table-wrapper">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>App ID</th>
                <th>Status</th>
                <th>Candidate Name</th>
                <th>Applied Program</th>
                <th>12th Marks</th>
                <th>Scholarship Slab</th>
                <th>Contact</th>
                <th>Submitted On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                    No applicant records match your filter criteria. New candidate submissions from the public form will appear here automatically.
                  </td>
                </tr>
              ) : (
                filteredApps.map(app => (
                  <tr key={app.id}>
                    <td>
                      <strong style={{ color: 'var(--primary-navy)' }}>{app.applicationId}</strong>
                    </td>
                    <td>
                      {getStatusBadge(app.status || "SUBMITTED")}
                    </td>
                    <td>
                      <div style={{ fontWeight: '700', color: '#000000' }}>{app.fullName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.gender} • {app.category}</div>
                    </td>
                    <td>
                      <span style={{ fontWeight: '800', color: '#062a36' }}>{app.courseCode || app.programme}</span>
                    </td>
                    <td>
                      <strong>{app.twelfthPercentage}%</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>{app.twelfthBoard}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.8rem', color: app.scholarshipPercent > 0 ? '#166534' : 'var(--text-muted)', fontWeight: '700' }}>
                        {app.scholarshipTier || "Standard Tuition"}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600' }}>{app.phone}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.email}</div>
                    </td>
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {app.submittedAt}
                    </td>
                    <td>
                      <button 
                        onClick={() => handleOpenInspect(app)}
                        className="btn-outline-white"
                        style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', padding: '0.35rem 0.65rem', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Eye size={13} /> Review &amp; Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Applicant Inspection & Action Modal */}
      {inspectingApp && (
        <div className="modal-overlay" onClick={() => setInspectingApp(null)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '820px' }}>
            <div className="modal-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', margin: 0 }}>
                    Applicant Dossier: {inspectingApp.fullName}
                  </h3>
                  {getStatusBadge(inspectingApp.status || "SUBMITTED")}
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Application ID: <strong>{inspectingApp.applicationId}</strong> • Submitted: {inspectingApp.submittedAt}
                </span>
              </div>
              <button onClick={() => setInspectingApp(null)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              {/* Top Summary Bar */}
              <div style={{ background: '#f0fdf4', border: '1.5px solid #bbf7d0', borderRadius: '6px', padding: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#166534', fontWeight: 800, textTransform: 'uppercase' }}>Program Applied</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#062a36' }}>
                      {inspectingApp.courseTitle || inspectingApp.courseCode || inspectingApp.programme}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#166534', fontWeight: 800, textTransform: 'uppercase' }}>Claimed Scholarship Concession</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#15803d' }}>
                      {inspectingApp.scholarshipTier || "Standard Tuition"} {inspectingApp.scholarshipPercent ? `(${inspectingApp.scholarshipPercent}% Concession)` : ''}
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid 1: Personal & Guardian Information */}
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#062a36', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                1. Personal &amp; Guardian Credentials
              </h4>
              <div className="slip-details-grid" style={{ marginBottom: '1.25rem' }}>
                <div className="slip-detail-cell">
                  <div className="label">Full Name</div>
                  <div className="value">{inspectingApp.fullName}</div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">Father's / Guardian's Name</div>
                  <div className="value">{inspectingApp.fatherName || inspectingApp.parentName || "Not specified"}</div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">Mother's Name</div>
                  <div className="value">{inspectingApp.motherName || "Not specified"}</div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">Gender &amp; Category</div>
                  <div className="value">{inspectingApp.gender} • {inspectingApp.category}</div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">Date of Birth</div>
                  <div className="value">{inspectingApp.dob || "Not specified"}</div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">Candidate Contact</div>
                  <div className="value">{inspectingApp.phone} | {inspectingApp.email}</div>
                </div>
              </div>

              {/* Grid 2: Academic Qualifications */}
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#062a36', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                2. Academic Scorecard &amp; Eligibility
              </h4>
              <div className="slip-details-grid" style={{ marginBottom: '1.25rem' }}>
                <div className="slip-detail-cell">
                  <div className="label">12th Senior Secondary Score</div>
                  <div className="value" style={{ color: '#15803d', fontWeight: 900 }}>
                    {inspectingApp.twelfthPercentage}% ({inspectingApp.twelfthBoard} - {inspectingApp.twelfthStream || 'Regular'})
                  </div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">12th Passing Year &amp; School</div>
                  <div className="value">{inspectingApp.twelfthYear || "2024 / 2025"} • {inspectingApp.twelfthSchool || "CBSE / State School"}</div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">10th Secondary Score</div>
                  <div className="value">{inspectingApp.tenthPercentage}% ({inspectingApp.tenthBoard || "Board"})</div>
                </div>
                <div className="slip-detail-cell">
                  <div className="label">Residential Address</div>
                  <div className="value">
                    {inspectingApp.address || "Main Street"}, {inspectingApp.city || "NCR"}, {inspectingApp.state || "UP"} - {inspectingApp.pincode || ""}
                  </div>
                </div>
              </div>

              {/* Secretariat Status Updater & Counselor Notes */}
              <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '8px', border: '1.5px solid #cbd5e1' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#062a36', margin: '0 0 0.85rem' }}>
                  3. Secretariat Admission Status &amp; Counseling Notes
                </h4>
                <form onSubmit={handleSaveStatusAndNotes}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>Update Status:</label>
                      <select 
                        className="form-control" 
                        value={editStatus}
                        onChange={e => setEditStatus(e.target.value)}
                        style={{ fontWeight: 700 }}
                      >
                        <option value="SUBMITTED">Submitted (Pending Scrutiny)</option>
                        <option value="VERIFIED">Verified (Documents Checked)</option>
                        <option value="COUNSELING">In Counseling / Interview</option>
                        <option value="ADMITTED">Admitted (Fee Deposited)</option>
                        <option value="REJECTED">Rejected / Ineligible</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group" style={{ margin: '0 0 1rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>Counselor Notes &amp; Verification Remarks:</label>
                    <textarea 
                      className="form-control" 
                      rows={3}
                      value={editNotes}
                      onChange={e => setEditNotes(e.target.value)}
                      placeholder="Enter scrutiny notes, marksheet verification status, or callback schedule..."
                    />
                  </div>

                  <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.5rem 1.15rem' }}>
                    <CheckCircle2 size={16} /> Save Status &amp; Counselor Notes
                  </button>
                </form>
              </div>
            </div>

            <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <a 
                  href={`tel:${inspectingApp.phone}`} 
                  className="btn-outline-white"
                  style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <Phone size={14} /> Call Candidate
                </a>
                <a 
                  href={`mailto:${inspectingApp.email}`} 
                  className="btn-outline-white"
                  style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <Mail size={14} /> Send Email
                </a>
              </div>
              <button onClick={() => setInspectingApp(null)} className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
