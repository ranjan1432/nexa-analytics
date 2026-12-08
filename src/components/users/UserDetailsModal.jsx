import Avatar from '../common/Avatar';
import Badge from '../common/Badge';
import Modal from '../common/Modal';
import { formatDate } from '../../utils/formatters';

export default function UserDetailsModal({ user, onClose, onEdit }) {
  if (!user) return null;

  return (
    <Modal
      isOpen={Boolean(user)}
      onClose={onClose}
      title="User Profile Details"
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onEdit(user);
            }}
          >
            Edit User
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
        <Avatar name={user.name} size={52} />
        <div>
          <h4 style={{ fontSize: 17, fontWeight: 700 }}>{user.name}</h4>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{user.email}</div>
        </div>
      </div>

      <div className="detail-grid">
        <div className="detail-item">
          <div className="detail-label">User ID</div>
          <div className="detail-value mono">{user.id}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Role</div>
          <div className="detail-value">
            <Badge>{user.role}</Badge>
          </div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Account Status</div>
          <div className="detail-value">
            <Badge>{user.status}</Badge>
          </div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Registration Date</div>
          <div className="detail-value">{formatDate(user.registeredAt)}</div>
        </div>
      </div>
    </Modal>
  );
}
