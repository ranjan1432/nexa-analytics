import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLoginForm } from '../utils/validators';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('admin@nexa.com');
  const [password, setPassword] = useState('Nexa@123');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    const validationErrors = validateLoginForm({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login({ email, password, remember });
      addToast({
        title: 'Welcome back',
        message: 'Signed in to Nexa Analytics demo workspace.',
        type: 'success',
      });
      navigate(from, { replace: true });
    } catch (err) {
      setAuthError(err.message || 'Sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('admin@nexa.com');
    setPassword('Nexa@123');
    setErrors({});
    setAuthError('');
  };

  return (
    <div className="login-page">
      <div className="login-brand-panel">
        <div className="brand-link">
          <div className="brand-mark">
            <Sparkles size={18} />
          </div>
          <div className="brand-text-group">
            <span className="brand-name">NEXA ANALYTICS</span>
            <span className="brand-tag">Intelligence Cloud</span>
          </div>
        </div>

        <div className="login-brand-hero">
          <span className="badge badge-purple">
            <ShieldCheck size={13} />
            SaaS Business Intelligence
          </span>
          <h1 className="login-brand-title">
            Precision revenue & cohort telemetry for modern teams.
          </h1>
          <p className="login-brand-desc">
            Monitor recurring revenue, user growth, conversion velocity, and payment operations
            from a fast, unified command center.
          </p>

          <div className="login-preview-stats">
            <div className="login-mini-card">
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>MRR Velocity</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>$48,294</div>
              <div style={{ fontSize: 11.5, color: 'var(--status-success)', marginTop: 2 }}>
                +12.8% MoM
              </div>
            </div>
            <div className="login-mini-card">
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Active Seats</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>12,840</div>
              <div style={{ fontSize: 11.5, color: 'var(--accent-secondary)', marginTop: 2 }}>
                98.9% uptime
              </div>
            </div>
            <div className="login-mini-card">
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Conversion</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>4.82%</div>
              <div style={{ fontSize: 11.5, color: 'var(--status-success)', marginTop: 2 }}>
                +2.1% lift
              </div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Demo environment • Sample telemetry datasets stored locally in your browser.
        </div>
      </div>

      <div className="login-form-panel">
        <div className="card login-card">
          <div style={{ marginBottom: 22 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>Sign in to Nexa</h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Enter your demo credentials to access the intelligence dashboard.
            </p>
          </div>

          <div className="demo-credentials-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ color: 'var(--accent-primary)' }}>Demo Access</strong>
              <button
                type="button"
                onClick={fillDemoCredentials}
                style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-secondary)' }}
              >
                Auto-fill
              </button>
            </div>
            <div style={{ marginTop: 6, color: 'var(--text-secondary)' }}>
              Email: <code className="mono">admin@nexa.com</code>
              <br />
              Password: <code className="mono">Nexa@123</code>
            </div>
            <div style={{ marginTop: 6, fontSize: 11.5, color: 'var(--text-muted)' }}>
              Frontend demo authentication only — not connected to a production auth server.
            </div>
          </div>

          {authError && (
            <div
              role="alert"
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--status-danger-soft)',
                color: 'var(--status-danger)',
                fontSize: 13,
                marginBottom: 16,
              }}
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <div className="password-input-wrap">
                <Mail
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  id="login-email"
                  type="email"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  style={{ paddingLeft: 38 }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@nexa.com"
                  autoComplete="email"
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <div className="password-input-wrap">
                <Lock
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input ${errors.password ? 'has-error' : ''}`}
                  style={{ paddingLeft: 38, paddingRight: 40 }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13,
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                style={{ accentColor: 'var(--accent-primary)', width: 15, height: 15 }}
              />
              Remember me on this device
            </label>

            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
              {submitting ? 'Signing in...' : 'Sign in to Dashboard'}
              {!submitting && <ArrowRight size={16} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
