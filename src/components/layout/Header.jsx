import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import Avatar from '../common/Avatar';
import NotificationPanel from './NotificationPanel';

const ROUTE_TITLES = {
  '/': 'Overview',
  '/analytics': 'Analytics',
  '/users': 'Users',
  '/transactions': 'Transactions',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
};

const QUICK_ROUTES = [
  { label: 'Overview Dashboard', path: '/', type: 'Page' },
  { label: 'Analytics & Cohorts', path: '/analytics', type: 'Page' },
  { label: 'User Directory', path: '/users', type: 'Page' },
  { label: 'Transactions Ledger', path: '/transactions', type: 'Page' },
  { label: 'Notification Center', path: '/notifications', type: 'Page' },
  { label: 'Workspace Settings', path: '/settings', type: 'Page' },
];

export default function Header({ onOpenMobileMenu }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const { unreadCount, profile, dateRange, setDateRange, users, transactions } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const currentTitle = ROUTE_TITLES[location.pathname] || 'Dashboard';

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matchedRoutes = QUICK_ROUTES.filter((r) => r.label.toLowerCase().includes(q)).slice(0, 3);
    const matchedUsers = users
      .filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
      .slice(0, 3)
      .map((u) => ({ label: u.name, sub: u.email, path: '/users', type: 'User' }));
    const matchedTx = transactions
      .filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.customer.toLowerCase().includes(q) ||
          t.product.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((t) => ({ label: `${t.id} • ${t.customer}`, sub: t.product, path: '/transactions', type: 'Transaction' }));

    return [...matchedRoutes, ...matchedUsers, ...matchedTx];
  }, [searchQuery, users, transactions]);

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    addToast({ title: 'Signed out', message: 'Your demo session has ended.', type: 'info' });
    navigate('/login');
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>

        <nav className="breadcrumb" aria-label="Breadcrumb">
          <span className="breadcrumb-root">Nexa</span>
          <ChevronRight size={14} className="text-muted" />
          <span className="breadcrumb-current">{currentTitle}</span>
        </nav>
      </div>

      <div className="header-right">
        <div className="global-search-wrap" ref={searchRef}>
          <Search size={15} className="global-search-icon" />
          <input
            type="text"
            className="global-search-input"
            placeholder="Search users, orders, pages..."
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchFocused(true);
            }}
            aria-label="Global search"
          />
          {searchFocused && searchQuery.trim() !== '' && (
            <div className="global-search-results">
              {searchResults.length === 0 ? (
                <div style={{ padding: '12px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                  No matches for "{searchQuery}"
                </div>
              ) : (
                searchResults.map((item, idx) => (
                  <button
                    key={`${item.type}-${idx}`}
                    type="button"
                    className="search-result-item"
                    onClick={() => {
                      navigate(item.path);
                      setSearchFocused(false);
                      setSearchQuery('');
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{item.label}</div>
                      {item.sub && (
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{item.sub}</div>
                      )}
                    </div>
                    <span className="badge badge-neutral" style={{ fontSize: 10.5 }}>
                      {item.type}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <select
          className="header-date-select"
          value={dateRange}
          onChange={(e) => {
            setDateRange(e.target.value);
            addToast({
              title: 'Date range updated',
              message: `Showing metrics for the selected window.`,
              type: 'info',
              duration: 2000,
            });
          }}
          aria-label="Global date range"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="12m">Last 12 months</option>
        </select>

        <button
          type="button"
          className="header-icon-btn"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          title={theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <div className="dropdown-anchor" ref={notifRef}>
          <button
            type="button"
            className="header-icon-btn"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label="Open notifications"
          >
            <Bell size={17} />
            {unreadCount > 0 && <span className="notification-dot-badge">{unreadCount}</span>}
          </button>
          {notifOpen && <NotificationPanel onClose={() => setNotifOpen(false)} />}
        </div>

        <div className="dropdown-anchor" ref={profileRef}>
          <button
            type="button"
            className="profile-trigger"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-label="Open profile menu"
          >
            <Avatar name={profile.name} src={profile.avatarUrl} size={30} />
            <span className="profile-trigger-name">{profile.name}</span>
            <ChevronDown size={14} className="text-secondary" />
          </button>

          {profileOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{profile.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{profile.email}</div>
              </div>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/settings');
                }}
              >
                <User size={15} />
                Profile & Account
              </button>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/settings');
                }}
              >
                <Settings size={15} />
                Preferences
              </button>
              <button
                type="button"
                className="dropdown-item danger"
                onClick={handleLogout}
              >
                <LogOut size={15} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
