import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Lock, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  const { login, authError, setAuthError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (res.success) {
      navigate('/admin/dashboard', { replace: true });
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, var(--primary-navy-dark) 0%, var(--primary-navy) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div style={{ maxWidth: '480px', width: '100%', background: '#ffffff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)', overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ background: 'var(--primary-navy)', padding: '2rem', textAlign: 'center', color: '#ffffff' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(197,155,39,0.2)', border: '2px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <Lock size={26} color="var(--accent-gold-light)" />
          </div>
          <h2 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '0.35rem' }}>
            Administrative Secretariat
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)' }}>
            IIF College of Commerce and Management Studies
          </p>
        </div>

        {/* Form Body */}
        <div style={{ padding: '2rem' }}>
          {authError && (
            <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.85rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', marginBottom: '1.25rem', fontWeight: '600' }}>
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Official Staff Email</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  required
                  className="form-control"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    if (authError) setAuthError("");
                  }}
                  placeholder="Enter your official email"
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                required
                className="form-control"
                value={password}
                onChange={e => {
                  setPassword(e.target.value);
                  if (authError) setAuthError("");
                }}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="btn-primary-gold"
              disabled={submitting}
              style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', padding: '0.85rem' }}
            >
              {submitting ? 'Verifying…' : 'Sign In to Management Dashboard'} <ArrowRight size={18} />
            </button>
          </form>

          <p style={{ marginTop: '1.25rem', fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.55 }}>
            Authorized staff only. Access is monitored and protected by secure authentication.
          </p>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link to="/" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'underline' }}>
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
