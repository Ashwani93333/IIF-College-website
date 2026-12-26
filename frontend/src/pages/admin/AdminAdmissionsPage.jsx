import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search, Download, Eye, Phone, Mail, CheckCircle2
} from 'lucide-react';
import ApplicationPrint from '../../components/application/ApplicationPrint';
import { downloadPdf } from '../../utils/pdfGenerator';
import { resolveAssetUrl } from '../../api/apiClient';

function parseJsonArray(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function normalizeApplication(app) {
  const examinations = (Array.isArray(app.examinations) && app.examinations.length)
    ? app.examinations
    : parseJsonArray(app.examinationsJson);
  const occupations = (Array.isArray(app.occupations) && app.occupations.length)
    ? app.occupations
    : parseJsonArray(app.occupationsJson);
  const weightage = (Array.isArray(app.weightage) && app.weightage.length)
    ? app.weightage
    : parseJsonArray(app.weightageJson);

  const tenth = examinations[0] || {};
  const twelfth = examinations[1] || {};

  return {
    ...app,
    phone: app.phone || app.phoneNumber || '',
    mobile: app.mobile || app.phoneNumber || app.phone || '',
    dob: app.dob || app.dateOfBirth || '',
    mailingAddress: app.mailingAddress || app.address || '',
    permanentAddress: app.permanentAddress || app.mailingAddress || app.address || '',
    examinations,
    occupations,
    weightage,
    tenthPercentage: app.tenthPercentage ?? tenth.percentage ?? '',
    twelfthPercentage: app.twelfthPercentage ?? twelfth.percentage ?? '',
    twelfthBoard: app.twelfthBoard || twelfth.board || '',
    twelfthStream: app.twelfthStream || 'Regular',
    scholarshipTier: app.scholarshipTier || app.scholarshipApplied || 'Standard Tuition',
    scholarshipPercent: Number(app.scholarshipPercent ?? app.scholarshipPercentage ?? 0),
    courseCode: app.courseCode || app.programme || app.course?.courseCode || '',
    courseTitle: app.courseTitle || app.course?.title || app.programme || '',
    parentName: app.parentName || app.fatherName || '',
    photoUrl: resolveAssetUrl(app.photoUrl),
    signatureUrl: resolveAssetUrl(app.signatureUrl)
  };
}

function buildPdfData(app) {
  return {
    ...app,
    photoUrl: resolveAssetUrl(app.photoUrl),
    signatureUrl: resolveAssetUrl(app.signatureUrl)
  };
}

function maskAadhaar(value) {
  if (!value) return '—';
  const digits = String(value).replace(/\D/g, '');
  if (digits.length === 12) {
    return `•••• •••• ${digits.slice(8)}`;
  }
  return value;
}

function display(value) {
  if (value === undefined || value === null || value === '') return '—';
  return value;
}

function DetailCell({ label, children }) {
  return (
    <div className="slip-detail-cell">
      <div className="label">{label}</div>
      <div className="value" style={{ wordBreak: 'break-word' }}>
        {children === undefined || children === null || children === '' ? '—' : children}
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h4 style={{
      fontSize: '0.95rem',
      fontWeight: 800,
      color: '#592106',
      margin: '0 0 0.75rem',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      {children}
    </h4>
  );
}

export default function AdminAdmissionsPage() {
  const { applications, updateApplicationStatus } = useApp();

  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [inspectingApp, setInspectingApp] = useState(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const pdfRef = useRef(null);

  // Counselor Note & Status Form in Modal
  const [editStatus, setEditStatus] = useState("SUBMITTED");
  const [editNotes, setEditNotes] = useState("");

  const handleOpenInspect = (app) => {
    const normalized = normalizeApplication(app);
    setInspectingApp(normalized);
    setEditStatus(normalized.status || "SUBMITTED");
    setEditNotes(normalized.counselorNotes || "");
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

  const handleDownloadApplicationPdf = async () => {
    if (!pdfRef.current || !inspectingApp) return;
    setIsDownloadingPdf(true);
    try {
      const safeName = (inspectingApp.fullName || 'Candidate').replace(/[^a-zA-Z0-9]/g, '_');
      await downloadPdf(pdfRef.current, `IIF_Application_${safeName}.pdf`);
    } catch (err) {
      console.error('Unable to generate application PDF:', err);
      alert('Could not download the application PDF. Please try again.');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  // Filtered List
  const filteredApps = applications.filter(app => {
    const s = search.toLowerCase();
    const matchesSearch =
      (app.fullName || "").toLowerCase().includes(s) ||
      (app.applicationId || "").toLowerCase().includes(s) ||
      (app.phone || app.phoneNumber || "").includes(s) ||
      (app.email || "").toLowerCase().includes(s) ||
      (app.parentName || app.fatherName || "").toLowerCase().includes(s);

    const matchesCourse = filterCourse === "All" || (app.courseCode || app.programme || app.course?.courseCode) === filterCourse;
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
      a.phone || a.phoneNumber || '',
      a.email || '',
      `"${a.parentName || a.fatherName || ''}"`,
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
                      <span style={{ fontWeight: '800', color: '#592106' }}>{app.courseCode || app.programme}</span>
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
                      <div style={{ fontSize: '0.82rem', fontWeight: '600' }}>{app.phone || app.phoneNumber}</div>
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

      {/* Off-screen PDF host for the currently inspected application */}
      {inspectingApp && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: '-10000px',
            top: 0,
            width: '210mm',
            background: '#ffffff',
            zIndex: -9999,
            pointerEvents: 'none'
          }}
        >
          <div ref={pdfRef}>
            <ApplicationPrint data={buildPdfData(inspectingApp)} isDraft={false} />
          </div>
        </div>
      )}

      {/* Applicant Inspection & Action Modal */}
      {inspectingApp && (
        <div className="modal-overlay" onClick={() => setInspectingApp(null)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '960px' }}>
            <div className="modal-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', margin: 0 }}>
                    Applicant Dossier: {inspectingApp.fullName}
                  </h3>
                  {getStatusBadge(inspectingApp.status || "SUBMITTED")}
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Application ID: <strong>{inspectingApp.applicationId}</strong> • Submitted: {inspectingApp.submittedAt || 'Just now'}
                </span>
              </div>
              <button onClick={() => setInspectingApp(null)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
              {/* Top Summary Bar */}
              <div style={{ background: '#f0fdf4', border: '1.5px solid #bbf7d0', borderRadius: '6px', padding: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#166534', fontWeight: 800, textTransform: 'uppercase' }}>Program Applied</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#592106' }}>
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

              {/* Photograph & Signature */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <div style={{ border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.75rem', background: '#f8fafc', textAlign: 'center', minWidth: '150px' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Photograph</div>
                  {inspectingApp.photoUrl ? (
                    <img src={inspectingApp.photoUrl} alt="Candidate" style={{ width: '96px', height: '120px', objectFit: 'cover', border: '1px solid #94a3b8', borderRadius: '4px' }} />
                  ) : (
                    <div style={{ width: '96px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #94a3b8', borderRadius: '4px', color: '#94a3b8', fontSize: '0.72rem', margin: '0 auto' }}>Not uploaded</div>
                  )}
                </div>
                <div style={{ border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.75rem', background: '#f8fafc', textAlign: 'center', flex: 1, minWidth: '220px' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Candidate Signature</div>
                  {inspectingApp.signatureUrl ? (
                    <img src={inspectingApp.signatureUrl} alt="Signature" style={{ maxHeight: '90px', maxWidth: '260px', objectFit: 'contain' }} />
                  ) : (
                    <div style={{ height: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #94a3b8', borderRadius: '4px', color: '#94a3b8', fontSize: '0.72rem' }}>Not uploaded</div>
                  )}
                </div>
              </div>

              {/* 1. Programme & Session */}
              <SectionTitle>1. Programme &amp; Submission Details</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1.5rem' }}>
                <DetailCell label="Application ID">{inspectingApp.applicationId}</DetailCell>
                <DetailCell label="Academic Session">{inspectingApp.academicSession}</DetailCell>
                <DetailCell label="Programme">{inspectingApp.programme}</DetailCell>
                <DetailCell label="Course Title">{inspectingApp.courseTitle}</DetailCell>
                <DetailCell label="Admission Pathway">{inspectingApp.writtenExam}</DetailCell>
                <DetailCell label="Entrance Roll Number">{inspectingApp.examRollNo}</DetailCell>
                <DetailCell label="Entrance Score">{inspectingApp.examScore}</DetailCell>
                <DetailCell label="Submitted At">{inspectingApp.submittedAt}</DetailCell>
              </div>

              {/* 2. Personal & Guardian */}
              <SectionTitle>2. Personal &amp; Guardian Credentials</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1.5rem' }}>
                <DetailCell label="Candidate Title">{inspectingApp.candidateTitle}</DetailCell>
                <DetailCell label="Full Name">{inspectingApp.fullName}</DetailCell>
                <DetailCell label="Father's / Husband's Name">{inspectingApp.fatherName || inspectingApp.parentName}</DetailCell>
                <DetailCell label="Father's Designation / Occupation">{inspectingApp.fatherDesignation}</DetailCell>
                <DetailCell label="Father's Address">{inspectingApp.fatherAddress}</DetailCell>
                <DetailCell label="Mother's Name">{inspectingApp.motherName}</DetailCell>
                <DetailCell label="Mother's Profession">{inspectingApp.motherProfession}</DetailCell>
                <DetailCell label="Nationality">{inspectingApp.nationality}</DetailCell>
                <DetailCell label="Marital Status">{inspectingApp.maritalStatus}</DetailCell>
                <DetailCell label="Date of Birth">{inspectingApp.dob}</DetailCell>
                <DetailCell label="Age">{inspectingApp.age ? `${inspectingApp.age} Years` : ''}</DetailCell>
                <DetailCell label="Gender">{inspectingApp.gender}</DetailCell>
                <DetailCell label="Category">{inspectingApp.category}</DetailCell>
                <DetailCell label="Aadhaar Number">{maskAadhaar(inspectingApp.aadharNumber)}</DetailCell>
                <DetailCell label="Sponsored / NRI">{inspectingApp.isSponsored ? 'Yes' : 'No'}</DetailCell>
              </div>

              {/* 3. Contact Information */}
              <SectionTitle>3. Contact Information</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1.5rem' }}>
                <DetailCell label="Candidate E-mail">{inspectingApp.email}</DetailCell>
                <DetailCell label="Mobile Number">{inspectingApp.phone}</DetailCell>
                <DetailCell label="Alternate Phone">{inspectingApp.alternatePhone}</DetailCell>
                <DetailCell label="Parent / Guardian Name">{inspectingApp.parentName}</DetailCell>
                <DetailCell label="Parent / Guardian Phone">{inspectingApp.parentPhone}</DetailCell>
                <DetailCell label="Mailing Address">{inspectingApp.mailingAddress}</DetailCell>
                <DetailCell label="Permanent Address">{inspectingApp.permanentAddress}</DetailCell>
              </div>

              {/* 4. Academic Record */}
              <SectionTitle>4. Academic Scorecard &amp; Eligibility</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1rem' }}>
                <DetailCell label="10th Percentage">{inspectingApp.tenthPercentage ? `${inspectingApp.tenthPercentage}%` : ''}</DetailCell>
                <DetailCell label="12th Board">{inspectingApp.twelfthBoard}</DetailCell>
                <DetailCell label="12th Percentage">{inspectingApp.twelfthPercentage ? `${inspectingApp.twelfthPercentage}%` : ''}</DetailCell>
                <DetailCell label="12th Stream">{inspectingApp.twelfthStream}</DetailCell>
              </div>

              {inspectingApp.examinations.length > 0 && (
                <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                    <thead>
                      <tr style={{ background: '#f1f5f9' }}>
                        <th style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem', textAlign: 'left' }}>Examination</th>
                        <th style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem', textAlign: 'left' }}>Board / School</th>
                        <th style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem' }}>Year</th>
                        <th style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem' }}>Division</th>
                        <th style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem' }}>Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inspectingApp.examinations.map((exam, index) => (
                        <tr key={index}>
                          <td style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem', fontWeight: 700 }}>{display(exam.exam)}</td>
                          <td style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem' }}>{display(exam.board)}</td>
                          <td style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem', textAlign: 'center' }}>{display(exam.year)}</td>
                          <td style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem', textAlign: 'center' }}>{display(exam.division)}</td>
                          <td style={{ border: '1px solid #cbd5e1', padding: '0.45rem 0.6rem', textAlign: 'center' }}>{exam.percentage ? `${exam.percentage}%` : '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <SectionTitle>5. Occupation &amp; Weightage Claimed</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1.5rem' }}>
                <DetailCell label="Occupation Details">
                  {inspectingApp.occupations.length > 0
                    ? (
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        {inspectingApp.occupations.map((occupation, index) => (
                          <li key={index}>
                            {[occupation.employer, occupation.designation, occupation.period].filter(Boolean).join(' • ') || '—'}
                          </li>
                        ))}
                      </ul>
                    )
                    : 'None (Fresher / Student)'}
                </DetailCell>
                <DetailCell label="Weightage Claimed">
                  {inspectingApp.weightage.length > 0
                    ? (
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        {inspectingApp.weightage.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    )
                    : 'None'}
                </DetailCell>
              </div>

              {/* 6. Fee, ID & Category */}
              <SectionTitle>6. Fee, ID &amp; Category</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1.5rem' }}>
                <DetailCell label="Payment Mode">{inspectingApp.paymentMode}</DetailCell>
                <DetailCell label="Payment Date">{inspectingApp.paymentDate}</DetailCell>
                <DetailCell label="Bank Name">{inspectingApp.bankName}</DetailCell>
                <DetailCell label="Branch Name">{inspectingApp.branchName}</DetailCell>
                <DetailCell label="Transaction Reference">{inspectingApp.txnRefNumber}</DetailCell>
                <DetailCell label="Amount Paid">{inspectingApp.amountPaid ? `₹${inspectingApp.amountPaid}` : ''}</DetailCell>
                <DetailCell label="Aadhaar Number">{maskAadhaar(inspectingApp.aadharNumber)}</DetailCell>
                <DetailCell label="Category">{inspectingApp.category}</DetailCell>
                <DetailCell label="Sponsored / NRI">{inspectingApp.isSponsored ? 'Yes' : 'No'}</DetailCell>
                <DetailCell label="Scholarship Concession">{inspectingApp.scholarshipTier}</DetailCell>
                <DetailCell label="Scholarship Percentage">{inspectingApp.scholarshipPercent ? `${inspectingApp.scholarshipPercent}%` : '0%'}</DetailCell>
              </div>

              {/* 7. Part B */}
              <SectionTitle>7. Part B — Qualitative Details</SectionTitle>
              <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: '0.25rem' }}>14. Major Extracurricular Activities</div>
                  <div style={{ fontSize: '0.88rem', color: '#0f172a', whiteSpace: 'pre-wrap' }}>{display(inspectingApp.extracurricular)}</div>
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: '0.25rem' }}>15. Distinctions &amp; Awards</div>
                  <div style={{ fontSize: '0.88rem', color: '#0f172a', whiteSpace: 'pre-wrap' }}>{display(inspectingApp.awards)}</div>
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: '0.25rem' }}>16. Why do you wish to join this programme?</div>
                  <div style={{ fontSize: '0.88rem', color: '#0f172a', whiteSpace: 'pre-wrap' }}>{display(inspectingApp.statementOfPurpose)}</div>
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: '0.25rem' }}>17. Additional Information</div>
                  <div style={{ fontSize: '0.88rem', color: '#0f172a', whiteSpace: 'pre-wrap' }}>{display(inspectingApp.additionalInfo)}</div>
                </div>
              </div>

              {/* 8. References */}
              <SectionTitle>8. References</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1.5rem' }}>
                <DetailCell label="Reference 1 — Name">{inspectingApp.ref1Name}</DetailCell>
                <DetailCell label="Reference 1 — Designation / Organisation">
                  {[inspectingApp.ref1Designation, inspectingApp.ref1Org].filter(Boolean).join(' • ')}
                </DetailCell>
                <DetailCell label="Reference 1 — Contact">{inspectingApp.ref1Contact}</DetailCell>
                <DetailCell label="Reference 2 — Name">{inspectingApp.ref2Name}</DetailCell>
                <DetailCell label="Reference 2 — Designation / Organisation">
                  {[inspectingApp.ref2Designation, inspectingApp.ref2Org].filter(Boolean).join(' • ')}
                </DetailCell>
                <DetailCell label="Reference 2 — Contact">{inspectingApp.ref2Contact}</DetailCell>
              </div>

              {/* 9. Declaration */}
              <SectionTitle>9. Declaration</SectionTitle>
              <div className="slip-details-grid" style={{ marginBottom: '1.5rem' }}>
                <DetailCell label="Declaration Accepted">{inspectingApp.declarationAccepted ? 'Yes' : 'No'}</DetailCell>
                <DetailCell label="Declaration Date">{inspectingApp.declarationDate}</DetailCell>
              </div>

              {/* Secretariat Status Updater & Counselor Notes */}
              <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '8px', border: '1.5px solid #cbd5e1' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#592106', margin: '0 0 0.85rem' }}>
                  10. Secretariat Admission Status &amp; Counseling Notes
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

            <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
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
                <button
                  type="button"
                  onClick={handleDownloadApplicationPdf}
                  disabled={isDownloadingPdf}
                  className="btn-primary-gold"
                  style={{ fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: isDownloadingPdf ? 'wait' : 'pointer' }}
                >
                  <Download size={14} /> {isDownloadingPdf ? 'Generating PDF...' : 'Download Application PDF'}
                </button>
              </div>
              <button onClick={() => setInspectingApp(null)} className="btn-outline-white" style={{ fontSize: '0.85rem', color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)' }}>
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
