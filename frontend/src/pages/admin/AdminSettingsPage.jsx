import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/apiClient';
import { Settings, Save, Bell, Phone, Mail, MapPin, Lock, Eye, EyeOff, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminSettingsPage() {
  const { settings, updateSettings, showToast } = useApp();
  const { currentUser } = useAuth();

  const [pwdForm, setPwdForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPwd, setShowPwd] = useState({
    old: false,
    new: false,
    confirm: false
  });
  const [pwdSubmitting, setPwdSubmitting] = useState(false);
  const [pwdFeedback, setPwdFeedback] = useState(null);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwdFeedback(null);

    if (!pwdForm.oldPassword || !pwdForm.newPassword || !pwdForm.confirmPassword) {
      setPwdFeedback({ type: 'error', message: 'Please fill in all password fields.' });
      return;
    }
    if (pwdForm.newPassword.length < 6) {
      setPwdFeedback({ type: 'error', message: 'New password must be at least 6 characters long.' });
      return;
    }
    if (pwdForm.newPassword === pwdForm.oldPassword) {
      setPwdFeedback({ type: 'error', message: 'New password must be different from your current password.' });
      return;
    }
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      setPwdFeedback({ type: 'error', message: 'New password and confirm password do not match.' });
      return;
    }

    setPwdSubmitting(true);
    try {
      const res = await apiClient.changePassword(pwdForm.oldPassword, pwdForm.newPassword);
      const msg = res?.message || 'Password updated successfully.';
      setPwdFeedback({ type: 'success', message: msg });
      setPwdForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      if (showToast) showToast(msg, 'success');
    } catch (err) {
      const msg = err?.message || 'Unable to change password. Please verify your current password.';
      setPwdFeedback({ type: 'error', message: msg });
      if (showToast) showToast(msg, 'error');
    } finally {
      setPwdSubmitting(false);
    }
  };

  const [form, setForm] = useState({
    collegeName: settings.collegeName,
    parentTrust: settings.parentTrust,
    affiliatedUniversity: settings.affiliatedUniversity,
    campusAddress: settings.campusAddress,
    phonePrimary: settings.phonePrimary,
    phoneSecondary: settings.phoneSecondary,
    emailGeneral: settings.emailGeneral,
    emailAdmissions: settings.emailAdmissions,
    antiRaggingHelpline: settings.antiRaggingHelpline,
    announcementTicker: settings.announcementTicker
  });

  // Keep the editable form in sync once the async configuration hydration completes.
  useEffect(() => {
    setForm({
      collegeName: settings.collegeName || '',
      parentTrust: settings.parentTrust || '',
      affiliatedUniversity: settings.affiliatedUniversity || '',
      campusAddress: settings.campusAddress || '',
      phonePrimary: settings.phonePrimary || '',
      phoneSecondary: settings.phoneSecondary || '',
      emailGeneral: settings.emailGeneral || '',
      emailAdmissions: settings.emailAdmissions || '',
      antiRaggingHelpline: settings.antiRaggingHelpline || '',
      announcementTicker: settings.announcementTicker || ''
    });
  }, [
    settings.collegeName,
    settings.parentTrust,
    settings.affiliatedUniversity,
    settings.campusAddress,
    settings.phonePrimary,
    settings.phoneSecondary,
    settings.emailGeneral,
    settings.emailAdmissions,
    settings.antiRaggingHelpline,
    settings.announcementTicker
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div style={{ maxWidth: '850px' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
          System Configuration &amp; Alert Marquee CMS
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Configure live announcement marquee text, emergency helplines, official emails, and campus address.
        </p>
      </div>

      <div className="data-card" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit}>
          {/* Announcement Marquee Ticker */}
          <div style={{ background: '#fef3c7', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', border: '1px solid #fde68a' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '800', color: '#92400e', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
              <Bell size={16} />
              Public Top Announcement Ticker (Marquee Banner)
            </label>
            <textarea 
              rows="3" 
              className="form-control"
              value={form.announcementTicker}
              onChange={e => setForm({ ...form, announcementTicker: e.target.value })}
              style={{ background: '#fff' }}
            />
            <div style={{ fontSize: '0.75rem', color: '#92400e', marginTop: '0.35rem' }}>
              *Text scrolls continuously at the very top of the public website for urgent updates.
            </div>
          </div>

          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '1rem' }}>
            Institutional Identification
          </h3>

          <div className="form-group">
            <label>Institution Legal Title</label>
            <input 
              type="text" 
              className="form-control" 
              value={form.collegeName}
              onChange={e => setForm({ ...form, collegeName: e.target.value })}
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Parent Foundation / Trust</label>
              <input 
                type="text" 
                className="form-control" 
                value={form.parentTrust}
                onChange={e => setForm({ ...form, parentTrust: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Affiliated University</label>
              <input 
                type="text" 
                className="form-control" 
                value={form.affiliatedUniversity}
                onChange={e => setForm({ ...form, affiliatedUniversity: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Physical Campus Address</label>
            <input 
              type="text" 
              className="form-control" 
              value={form.campusAddress}
              onChange={e => setForm({ ...form, campusAddress: e.target.value })}
            />
          </div>

          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', margin: '1.5rem 0 1rem' }}>
            Helpline &amp; Contact Telephony
          </h3>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Primary Admission Phone</label>
              <input 
                type="text" 
                className="form-control" 
                value={form.phonePrimary}
                onChange={e => setForm({ ...form, phonePrimary: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Secondary Helpline</label>
              <input 
                type="text" 
                className="form-control" 
                value={form.phoneSecondary}
                onChange={e => setForm({ ...form, phoneSecondary: e.target.value })}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>General Secretariat Email</label>
              <input 
                type="email" 
                className="form-control" 
                value={form.emailGeneral}
                onChange={e => setForm({ ...form, emailGeneral: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Admissions Email</label>
              <input 
                type="email" 
                className="form-control" 
                value={form.emailAdmissions}
                onChange={e => setForm({ ...form, emailAdmissions: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Anti-Ragging Helpline Number</label>
            <input 
              type="text" 
              className="form-control" 
              value={form.antiRaggingHelpline}
              onChange={e => setForm({ ...form, antiRaggingHelpline: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button type="submit" className="btn-primary-gold">
              <Save size={16} /> Save System Configurations
            </button>
          </div>
        </form>
      </div>

      {/* Account Security & Change Password Card */}
      <div className="data-card" style={{ padding: '2rem', marginTop: '2rem' }} id="change-password">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: '#472510',
            color: '#ffcc4e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', color: '#472510', margin: 0, fontFamily: 'var(--sg-heading-font, "Open Sans", sans-serif)', fontWeight: 700 }}>
              Account Security &amp; Change Password
            </h3>
            <p style={{ color: '#475569', fontSize: '0.86rem', margin: '0.15rem 0 0' }}>
              Signed in as <strong style={{ color: '#472510' }}>{currentUser?.email || 'Administrator'}</strong>
            </p>
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid #e2e8f0', margin: '1.25rem 0' }} />

        {pwdFeedback && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.25rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            background: pwdFeedback.type === 'success' ? '#ecfdf5' : '#fef2f2',
            color: pwdFeedback.type === 'success' ? '#065f46' : '#991b1b',
            border: `1px solid ${pwdFeedback.type === 'success' ? '#a7f3d0' : '#fecaca'}`
          }}>
            {pwdFeedback.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span>{pwdFeedback.message}</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} autoComplete="off">
          <div className="form-group">
            <label>Current Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPwd.old ? 'text' : 'password'}
                required
                className="form-control"
                value={pwdForm.oldPassword}
                onChange={e => {
                  setPwdForm({ ...pwdForm, oldPassword: e.target.value });
                  if (pwdFeedback) setPwdFeedback(null);
                }}
                placeholder="Enter your current password"
                autoComplete="current-password"
                style={{ paddingRight: '2.75rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPwd(prev => ({ ...prev, old: !prev.old }))}
                aria-label={showPwd.old ? 'Hide current password' : 'Show current password'}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64748b',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0.2rem',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {showPwd.old ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>New Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPwd.new ? 'text' : 'password'}
                  required
                  minLength={6}
                  className="form-control"
                  value={pwdForm.newPassword}
                  onChange={e => {
                    setPwdForm({ ...pwdForm, newPassword: e.target.value });
                    if (pwdFeedback) setPwdFeedback(null);
                  }}
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                  style={{ paddingRight: '2.75rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(prev => ({ ...prev, new: !prev.new }))}
                  aria-label={showPwd.new ? 'Hide new password' : 'Show new password'}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#64748b',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.2rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  {showPwd.new ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Confirm New Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPwd.confirm ? 'text' : 'password'}
                  required
                  minLength={6}
                  className="form-control"
                  value={pwdForm.confirmPassword}
                  onChange={e => {
                    setPwdForm({ ...pwdForm, confirmPassword: e.target.value });
                    if (pwdFeedback) setPwdFeedback(null);
                  }}
                  placeholder="Re-enter new password"
                  autoComplete="new-password"
                  style={{ paddingRight: '2.75rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(prev => ({ ...prev, confirm: !prev.confirm }))}
                  aria-label={showPwd.confirm ? 'Hide confirm password' : 'Show confirm password'}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#64748b',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.2rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  {showPwd.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
              Use at least 6 characters with a mix of letters, numbers, and symbols.
            </span>
            <button
              type="submit"
              className="btn-primary-gold"
              disabled={pwdSubmitting}
              style={{ opacity: pwdSubmitting ? 0.7 : 1 }}
            >
              <Lock size={15} /> {pwdSubmitting ? 'Updating…' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
