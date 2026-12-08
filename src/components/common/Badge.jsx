const VARIANT_MAP = {
  Active: 'success',
  Completed: 'success',
  Admin: 'purple',
  Analyst: 'cyan',
  Editor: 'warning',
  Viewer: 'neutral',
  Pending: 'warning',
  Inactive: 'neutral',
  Failed: 'danger',
  Refunded: 'purple',
};

export default function Badge({ children, variant, showDot = true }) {
  const resolved = variant || VARIANT_MAP[children] || 'neutral';
  return (
    <span className={`badge badge-${resolved}`}>
      {showDot && <span className="badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
