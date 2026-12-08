import { useState } from 'react';
import { BellRing, Moon, Palette, Shield, Sun, User } from 'lucide-react';
import Avatar from '../components/common/Avatar';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail, validatePasswordForm } from '../utils/validators';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'preferences', label: 'Preferences', icon: BellRing },
  { id: 'security', label: 'Security', icon: Shield },
];

export default function SettingsPage() {
  const { profile, updateProfile, preferences, updatePreferences } = useAppData();
  const { updateDemoPassword } = useAuth();
  const { theme, setTheme } = useTheme();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('profile');

  // Profile form state
  const [name, setName] = useState(profile.name || 'Admin');
  const [email, setEmail] = useState(profile.email || 'admin@nexa.com');
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl || '');
  const [profileErrors, setProfileErrors] = useState({});

  // Security form state
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const errs = {};
    if (!name.trim() || name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters.';
    }
    if (!isValidEmail(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    setProfileErrors(errs);
    if (Object.keys(errs).length > 0) return;

    updateProfile({
      name: name.trim(),
      email: email.trim(),
      avatarUrl: avatarUrl.trim(),
    });
    addToast({
      title: 'Profile saved',
      message: 'Your workspace profile has been persisted locally.',
      type: 'success',
    });
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 512 * 1024) {
      addToast({
        title: 'Image too large',
        message: 'Please select an image smaller than 512 KB.',
        type: 'warning',
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleTogglePreference = (key) => {
    const nextVal = !preferences[key];
    updatePreferences({ [key]: nextVal });
    addToast({
      title: 'Preference updated',
      message: 'Notification settings saved to LocalStorage.',
      type: 'info',
      duration: 2200,
    });
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    const errs = validatePasswordForm(passwords);
    setPasswordErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      updateDemoPassword(passwords.currentPassword, passwords.newPassword);
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      addToast({
        title: 'Password updated',
        message: 'Demo login password updated in LocalStorage.',
        type: 'success',
      });
    } catch (err) {
      setPasswordErrors({ currentPassword: err.message });
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Configure your profile, theme appearance, notification channels, and account security.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        <aside className="card settings-nav" aria-label="Settings sections">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                className={`settings-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </aside>

        <section className="card">
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} noValidate>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Profile Settings</h3>
                  <p className="card-subtitle">Update your display identity and avatar image</p>
                </div>
              </div>
              <div className="settings-section-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <Avatar name={name} src={avatarUrl} size={64} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                        Upload Avatar
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarUpload}
                          className="sr-only"
                        />
                      </label>
                      {avatarUrl && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setAvatarUrl('')}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      Upload a small PNG/JPG (&lt;512 KB) or paste an avatar URL below.
                    </span>
                  </div>
                </div>

                <div className="detail-grid">
                  <div className="form-group">
                    <label htmlFor="settings-name" className="form-label">
                      Display Name
                    </label>
                    <input
                      id="settings-name"
                      type="text"
                      className={`form-input ${profileErrors.name ? 'has-error' : ''}`}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {profileErrors.name && <span className="form-error">{profileErrors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="settings-email" className="form-label">
                      Email Address
                    </label>
                    <input
                      id="settings-email"
                      type="email"
                      className={`form-input ${profileErrors.email ? 'has-error' : ''}`}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {profileErrors.email && <span className="form-error">{profileErrors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="settings-avatar-url" className="form-label">
                    Profile Image URL (optional)
                  </label>
                  <input
                    id="settings-avatar-url"
                    type="url"
                    className="form-input"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    placeholder="https://example.com/avatar.png"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="btn btn-primary">
                    Save Profile
                  </button>
                </div>
              </div>
            </form>
          )}

          {activeTab === 'appearance' && (
            <div>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Appearance</h3>
                  <p className="card-subtitle">
                    Switch between Dark and Light interface themes across Nexa Analytics
                  </p>
                </div>
              </div>
              <div className="settings-section-body">
                <div className="theme-choice-grid">
                  <button
                    type="button"
                    className={`theme-choice-card ${theme === 'dark' ? 'active' : ''}`}
                    onClick={() => {
                      setTheme('dark');
                      addToast({ title: 'Dark theme active', type: 'info', duration: 2000 });
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <Moon size={18} style={{ color: 'var(--accent-primary)' }} />
                      <strong>Obsidian Dark</strong>
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      Deep slate surfaces (#0B0D12) with violet & cyan telemetry accents.
                    </p>
                  </button>

                  <button
                    type="button"
                    className={`theme-choice-card ${theme === 'light' ? 'active' : ''}`}
                    onClick={() => {
                      setTheme('light');
                      addToast({ title: 'Light theme active', type: 'info', duration: 2000 });
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <Sun size={18} style={{ color: 'var(--status-warning)' }} />
                      <strong>Daylight Crisp</strong>
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      High-contrast daylight workspace with clean borders and neutral cards.
                    </p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Notification Preferences</h3>
                  <p className="card-subtitle">Control how Nexa Analytics notifies you</p>
                </div>
              </div>
              <div className="settings-section-body" style={{ gap: 0 }}>
                <div className="preference-row">
                  <div>
                    <div style={{ fontWeight: 600 }}>Email Notifications</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      Receive weekly executive digests and invoice receipts by email.
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.emailNotifications}
                    aria-label="Toggle email notifications"
                    className={`toggle-switch ${preferences.emailNotifications ? 'checked' : ''}`}
                    onClick={() => handleTogglePreference('emailNotifications')}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>

                <div className="preference-row">
                  <div>
                    <div style={{ fontWeight: 600 }}>Activity Notifications</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      Real-time workspace alerts for new users, upgrades, and failed payments.
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.activityNotifications}
                    aria-label="Toggle activity notifications"
                    className={`toggle-switch ${preferences.activityNotifications ? 'checked' : ''}`}
                    onClick={() => handleTogglePreference('activityNotifications')}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>

                <div className="preference-row">
                  <div>
                    <div style={{ fontWeight: 600 }}>Marketing Notifications</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      Product release notes, benchmark studies, and webinar invitations.
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.marketingNotifications}
                    aria-label="Toggle marketing notifications"
                    className={`toggle-switch ${preferences.marketingNotifications ? 'checked' : ''}`}
                    onClick={() => handleTogglePreference('marketingNotifications')}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <form onSubmit={handleChangePassword} noValidate>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Security & Password</h3>
                  <p className="card-subtitle">
                    Update your local demo password (current default: Nexa@123)
                  </p>
                </div>
              </div>
              <div className="settings-section-body">
                <div className="form-group">
                  <label htmlFor="current-password" className="form-label">
                    Current Password
                  </label>
                  <input
                    id="current-password"
                    type="password"
                    className={`form-input ${passwordErrors.currentPassword ? 'has-error' : ''}`}
                    value={passwords.currentPassword}
                    onChange={(e) =>
                      setPasswords((prev) => ({ ...prev, currentPassword: e.target.value }))
                    }
                  />
                  {passwordErrors.currentPassword && (
                    <span className="form-error">{passwordErrors.currentPassword}</span>
                  )}
                </div>

                <div className="detail-grid">
                  <div className="form-group">
                    <label htmlFor="new-password" className="form-label">
                      New Password
                    </label>
                    <input
                      id="new-password"
                      type="password"
                      className={`form-input ${passwordErrors.newPassword ? 'has-error' : ''}`}
                      value={passwords.newPassword}
                      onChange={(e) =>
                        setPasswords((prev) => ({ ...prev, newPassword: e.target.value }))
                      }
                      placeholder="Min 8 chars, 1 uppercase, 1 number"
                    />
                    {passwordErrors.newPassword && (
                      <span className="form-error">{passwordErrors.newPassword}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirm-password" className="form-label">
                      Confirm New Password
                    </label>
                    <input
                      id="confirm-password"
                      type="password"
                      className={`form-input ${passwordErrors.confirmPassword ? 'has-error' : ''}`}
                      value={passwords.confirmPassword}
                      onChange={(e) =>
                        setPasswords((prev) => ({ ...prev, confirmPassword: e.target.value }))
                      }
                    />
                    {passwordErrors.confirmPassword && (
                      <span className="form-error">{passwordErrors.confirmPassword}</span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="btn btn-primary">
                    Update Password
                  </button>
                </div>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
