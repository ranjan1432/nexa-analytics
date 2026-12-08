import Badge from '../common/Badge';
import Modal from '../common/Modal';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function TransactionDetails({ transaction, onClose }) {
  if (!transaction) return null;

  return (
    <Modal
      isOpen={Boolean(transaction)}
      onClose={onClose}
      title={`Transaction Receipt — ${transaction.id}`}
      footer={
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      }
    >
      <div
        style={{
          padding: '16px 18px',
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(34,211,238,0.08))',
          border: '1px solid rgba(139,92,246,0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 18,
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Settlement Amount</div>
          <div style={{ fontSize: 24, fontWeight: 700, marginTop: 2 }}>
            {formatCurrency(transaction.amount)}
          </div>
        </div>
        <Badge>{transaction.status}</Badge>
      </div>

      <div className="detail-grid">
        <div className="detail-item">
          <div className="detail-label">Transaction ID</div>
          <div className="detail-value mono">{transaction.id}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Transaction Date</div>
          <div className="detail-value">{formatDate(transaction.date)}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Customer</div>
          <div className="detail-value">{transaction.customer}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Billing Email</div>
          <div className="detail-value">{transaction.customerEmail}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Product / Plan</div>
          <div className="detail-value">{transaction.product}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Payment Method</div>
          <div className="detail-value">{transaction.method}</div>
        </div>
      </div>
    </Modal>
  );
}
