import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';

export default function NotificationPanel({ onClose }) {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } =
    useAppData();
  const { addToast } = useToast();

  const recent = notifications.slice(0, 5);

  return (
    <div className="dropdown-menu notification-panel" role="region" aria-label="Notifications">
      <div className="notification-panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <strong style={{ fontSize: 13.5 }}>Notifications</strong>
          {unreadCount > 0 && <span className="nav-badge">{unreadCount} new</span>}
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            className="btn-ghost btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12 }}
            onClick={() => {
              markAllAsRead();
              addToast({ title: 'All caught up', message: 'Notifications marked as read.', type: 'info' });
            }}
          >
            <CheckCheck size={14} />
            Mark all read
          </button>
        )}
      </div>

      <div className="notification-panel-list">
        {recent.length === 0 ? (
          <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Bell size={22} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
            <div style={{ fontSize: 13 }}>No notifications yet</div>
          </div>
        ) : (
          recent.map((item) => (
            <div
              key={item.id}
              className={`notification-panel-item ${item.read ? '' : 'unread'}`}
            >
              <div
                style={{ flex: 1, cursor: 'pointer' }}
                onClick={() => !item.read && markAsRead(item.id)}
              >
                <div style={{ fontSize: 13, fontWeight: item.read ? 500 : 600 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {item.message}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                  {item.time}
                </div>
              </div>
              <button
                type="button"
                className="icon-action-btn danger"
                onClick={() => deleteNotification(item.id)}
                aria-label="Delete notification"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="notification-panel-footer">
        <Link
          to="/notifications"
          onClick={onClose}
          style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-primary)' }}
        >
          View all notifications
        </Link>
      </div>
    </div>
  );
}
