import { useMemo, useState } from 'react';
import { Bell, Check, CheckCheck, CreditCard, ShieldAlert, TrendingUp, Trash2, UserPlus } from 'lucide-react';
import Badge from '../components/common/Badge';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';

const CATEGORY_ICON = {
  billing: { icon: CreditCard, bg: 'var(--status-success-soft)', color: 'var(--status-success)' },
  analytics: { icon: TrendingUp, bg: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' },
  users: { icon: UserPlus, bg: 'var(--accent-secondary-soft)', color: 'var(--accent-secondary)' },
  alert: { icon: ShieldAlert, bg: 'var(--status-danger-soft)', color: 'var(--status-danger)' },
};

export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } =
    useAppData();
  const { addToast } = useToast();
  const [filter, setFilter] = useState('all');

  const visibleNotifications = useMemo(() => {
    if (filter === 'unread') return notifications.filter((n) => !n.read);
    return notifications;
  }, [notifications, filter]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">
            Stay informed about billing settlements, user changes, and telemetry alerts.
          </p>
        </div>
        <div className="page-actions">
          <div className="segmented-group" role="tablist" aria-label="Notification filter">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`segmented-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({notifications.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'unread'}
              className={`segmented-btn ${filter === 'unread' ? 'active' : ''}`}
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </button>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={unreadCount === 0}
            onClick={() => {
              markAllAsRead();
              addToast({
                title: 'All marked as read',
                message: 'Your notification inbox is up to date.',
                type: 'success',
              });
            }}
          >
            <CheckCheck size={15} />
            Mark all as read
          </button>
        </div>
      </div>

      <section className="card">
        {visibleNotifications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Bell size={22} />
            </div>
            <div className="empty-state-title">
              {filter === 'unread' ? 'No unread notifications' : 'Inbox is empty'}
            </div>
            <div className="empty-state-desc">
              {filter === 'unread'
                ? 'You have reviewed every alert in your workspace.'
                : 'New system alerts and billing updates will appear here.'}
            </div>
          </div>
        ) : (
          <div className="notifications-list">
            {visibleNotifications.map((item) => {
              const cfg = CATEGORY_ICON[item.category] || CATEGORY_ICON.analytics;
              const Icon = cfg.icon;
              return (
                <div
                  key={item.id}
                  className={`notification-row ${item.read ? '' : 'unread'}`}
                >
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flex: 1 }}>
                    <div
                      className="activity-icon"
                      style={{ backgroundColor: cfg.bg, color: cfg.color }}
                    >
                      <Icon size={17} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: item.read ? 500 : 700, fontSize: 14 }}>
                          {item.title}
                        </span>
                        {!item.read && (
                          <Badge variant="purple" showDot>
                            Unread
                          </Badge>
                        )}
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                        {item.message}
                      </p>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6 }}>
                        {item.time}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {!item.read && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          markAsRead(item.id);
                          addToast({ title: 'Marked as read', type: 'info', duration: 2000 });
                        }}
                      >
                        <Check size={14} />
                        Mark read
                      </button>
                    )}
                    <button
                      type="button"
                      className="icon-action-btn danger"
                      onClick={() => {
                        deleteNotification(item.id);
                        addToast({ title: 'Notification removed', type: 'info', duration: 2000 });
                      }}
                      aria-label={`Delete ${item.title}`}
                      title="Delete notification"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
