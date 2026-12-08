import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="empty-state" style={{ minHeight: '60vh', justifyContent: 'center' }}>
      <span className="badge badge-purple">404</span>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>Page not found</h1>
      <p className="empty-state-desc">
        The route you requested does not exist in Nexa Analytics.
      </p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 8 }}>
        <ArrowLeft size={16} />
        Back to Overview
      </Link>
    </div>
  );
}
