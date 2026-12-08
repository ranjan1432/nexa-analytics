import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

function MiniSparkline({ data = [], color = 'var(--accent-primary)' }) {
  if (!data.length) return null;
  const width = 76;
  const height = 28;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((val, idx) => {
      const x = (idx / Math.max(1, data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

const SPARK_COLORS = {
  purple: '#8B5CF6',
  cyan: '#22D3EE',
  green: '#22C55E',
  amber: '#F59E0B',
};

export default function StatCard({
  label,
  value,
  change,
  trend = 'up',
  comparison,
  icon: Icon,
  color = 'purple',
  sparkline = [],
}) {
  const isUp = trend === 'up';

  return (
    <div className="card card-hover stat-card">
      <div className="stat-card-top">
        <div>
          <div className="stat-label">{label}</div>
          <div className="stat-value">{value}</div>
        </div>
        {Icon && (
          <div className={`stat-icon-box ${color}`}>
            <Icon size={20} />
          </div>
        )}
      </div>

      <div className="stat-card-bottom">
        <div className="stat-meta">
          <span className={`stat-delta ${isUp ? 'up' : 'down'}`}>
            {isUp ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {change}
          </span>
          {comparison && <span className="stat-comparison">{comparison}</span>}
        </div>
        <MiniSparkline data={sparkline} color={SPARK_COLORS[color] || '#8B5CF6'} />
      </div>
    </div>
  );
}
