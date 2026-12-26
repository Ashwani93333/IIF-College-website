import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Users, FileText, BookOpen, Clock, ArrowUpRight, Plus, 
  ExternalLink, GraduationCap, Award, Image, MessageSquare, 
  Building2, ShieldCheck, Settings, Sparkles 
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { applications, notices, courses, faculty, gallery, testimonials, scholarships, dashboardStats } = useApp();

  const totalApplications = dashboardStats?.totalApplications ?? applications.length;
  const underScrutinyCount = applications.filter(a => a.twelfthPercentage >= 60).length;
  const activeNotices = dashboardStats?.totalNotices ?? notices.filter(n => n.isActive).length;
  const totalCourses = dashboardStats?.activeCourses ?? courses.length;

  const quickNavItems = [
    { label: "Admissions CRM", count: `${totalApplications} Applications`, link: "/admin/admissions", icon: <Users size={20} />, bg: "#e0f2fe", color: "#0369a1", desc: "Item 21: Full candidate application dossiers" },
    { label: "Degree Courses & Fees", count: `${totalCourses} Programs`, link: "/admin/courses", icon: <BookOpen size={20} />, bg: "#fef3c7", color: "#d97706", desc: "Item 13: BBA, B.Com, B.A. (NEP 2020) fee structures" },
    { label: "Fees & Scholarships", count: `${scholarships.length} Schemes`, link: "/admin/scholarships", icon: <Award size={20} />, bg: "#dcfce7", color: "#15803d", desc: "Items 17 & 18: Up to 25% fee waiver slabs" },
    { label: "Faculty Mentorship", count: `${faculty.length} Mentors`, link: "/admin/faculty", icon: <GraduationCap size={20} />, bg: "#f3e8ff", color: "#7e22ce", desc: "Items 3 & 20: Ivy pedigree & leadership profiles" },
    { label: "Campus Highlights & Media", count: `${gallery.length} Media Assets`, link: "/admin/media", icon: <Image size={20} />, bg: "#fee2e2", color: "#dc2626", desc: "Items 4 & 19: Shared category-wise highlights and photo gallery" },
    { label: "Official Circulars", count: `${activeNotices} Active`, link: "/admin/notices", icon: <FileText size={20} />, bg: "#f1f5f9", color: "#475569", desc: "Item 5: Board notices & exam notifications" },
    { label: "Student Testimonials", count: `${testimonials.length} Stories`, link: "/admin/testimonials", icon: <MessageSquare size={20} />, bg: "#e0e7ff", color: "#4338ca", desc: "Item 6: Authentic quotes & placement reviews" },
    { label: "Governance Bodies", count: "3 Councils", link: "/admin/governance", icon: <Building2 size={20} />, bg: "#ccfbf1", color: "#0f766e", desc: "Items 7, 8, 9: Governors, Committee & Council" },
    { label: "Approvals & Disclosures", count: "Statutory", link: "/admin/compliance", icon: <ShieldCheck size={20} />, bg: "#ffedd5", color: "#c2410c", desc: "Items 10 & 11: CCSU affiliations & public filings" },
    { label: "Site Configuration", count: "Global Ticker", link: "/admin/settings", icon: <Settings size={20} />, bg: "#f8fafc", color: "#334155", desc: "Header marquee, emergency contacts & bank QR" }
  ];

  return (
    <div>
      {/* Top Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--primary-navy)' }}>
            Secretariat Executive Overview
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Central administration hub for institutional operations, admissions CRM, degree fee configuration, and public website content management.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/admin/notices" className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
            <Plus size={16} /> Publish Notice
          </Link>
          <Link to="/admin/admissions" className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
            <Users size={16} /> Review Admissions ({totalApplications})
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="metrics-kpi-grid">
        <div className="kpi-card">
          <div>
            <div className="kpi-num">{totalApplications}</div>
            <div className="kpi-title">Total Applications Received</div>
          </div>
          <div className="kpi-icon-wrapper" style={{ background: '#e0f2fe', color: '#0369a1' }}>
            <Users size={24} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-num" style={{ color: '#0369a1' }}>{totalCourses}</div>
            <div className="kpi-title">Undergraduate Degree Programs</div>
          </div>
          <div className="kpi-icon-wrapper" style={{ background: '#fef3c7', color: '#d97706' }}>
            <BookOpen size={24} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-num" style={{ color: '#16a34a' }}>{underScrutinyCount}</div>
            <div className="kpi-title">Merit Scholarship Candidates</div>
          </div>
          <div className="kpi-icon-wrapper" style={{ background: '#dcfce7', color: '#16a34a' }}>
            <GraduationCap size={24} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-num">{activeNotices}</div>
            <div className="kpi-title">Published Circulars</div>
          </div>
          <div className="kpi-icon-wrapper" style={{ background: '#f3e8ff', color: '#7e22ce' }}>
            <FileText size={24} />
          </div>
        </div>
      </div>

      {/* Administration Quick Access CMS Hub */}
      <div className="data-card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-navy)', margin: '0 0 0.35rem' }}>
          Operations &amp; Content Management Hub
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 1.25rem' }}>
          Jump straight to any public section to update live records, fee structures, and media assets:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {quickNavItems.map((item, idx) => (
            <Link
              key={idx}
              to={item.link}
              style={{
                textDecoration: 'none',
                background: '#f8fafc',
                border: '1.5px solid #e2e8f0',
                borderRadius: '8px',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease'
              }}
              className="quick-nav-card"
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: item.bg, color: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {item.icon}
                  </div>
                  <span style={{ fontSize: '0.78rem', background: '#ffffff', border: '1px solid #cbd5e1', color: '#592106', padding: '0.15rem 0.45rem', borderRadius: '4px', fontWeight: 800 }}>
                    {item.count}
                  </span>
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#592106', margin: '0 0 0.25rem' }}>
                  {item.label}
                </h4>
                <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, lineHeight: 1.4 }}>
                  {item.desc}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: 800, color: '#472510', marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid #e2e8f0' }}>
                Open Management Console <ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Admissions Applications Table */}
      <div className="data-card" style={{ marginBottom: '2rem' }}>
        <div className="data-card-header">
          <div>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>
              Recent Admission Applicants (Item 21: Live Form Submissions)
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Latest digital applicants submitted through the public desk
            </span>
          </div>
          <Link to="/admin/admissions" style={{ fontSize: '0.85rem', color: 'var(--primary-navy)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            View Full CRM <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="data-table-wrapper">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>App ID</th>
                <th>Candidate Name</th>
                <th>Program</th>
                <th>12th Marks</th>
                <th>Contact Phone</th>
                <th>Submitted Date</th>
              </tr>
            </thead>
            <tbody>
              {applications.slice(0, 5).map(app => (
                <tr key={app.id}>
                  <td>
                    <Link to="/admin/admissions" style={{ color: 'var(--primary-navy)', fontWeight: '700', textDecoration: 'underline' }}>
                      {app.applicationId}
                    </Link>
                  </td>
                  <td><strong>{app.fullName}</strong></td>
                  <td>{app.courseCode || app.programme}</td>
                  <td>{app.twelfthPercentage}%</td>
                  <td>{app.phone}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {app.submittedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Undergraduate Programs Overview */}
      <div className="data-card">
        <div className="data-card-header">
          <h3 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)' }}>
            Undergraduate Programs Overview (Item 13: NEP 2020)
          </h3>
          <Link to="/admin/courses" style={{ fontSize: '0.8rem', color: 'var(--primary-navy)', fontWeight: '700' }}>
            Manage Fees &amp; Semesters
          </Link>
        </div>
        <div style={{ padding: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {courses.map(course => (
            <div key={course.id} style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontWeight: '700', color: 'var(--primary-navy)', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                {course.title.split('(')[0]}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                Intake: {course.seatIntake} Seats | {course.degree}
              </div>
              <div style={{ fontWeight: '800', color: 'var(--primary-navy)', fontSize: '1.1rem' }}>
                ₹{course.annualFee?.toLocaleString()}/yr
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
