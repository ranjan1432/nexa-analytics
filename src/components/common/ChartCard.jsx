export default function ChartCard({ title, subtitle, action, loading = false, children, className = '' }) {
  return (
    <section className={`card ${className}`}>
      <div className="card-header">
        <div>
          <h3 className="card-title">{title}</h3>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>

      {loading ? (
        <div className="chart-body-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="skeleton" style={{ width: '100%', height: '100%' }} />
        </div>
      ) : (
        children
      )}
    </section>
  );
}
