import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  DollarSign,
  ShoppingBag,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Badge from '../components/common/Badge';
import ChartCard from '../components/common/ChartCard';
import StatCard from '../components/common/StatCard';
import { useAppData } from '../context/AppDataContext';
import {
  OVERVIEW_KPIS,
  REVENUE_BY_CATEGORY,
  REVENUE_OVERVIEW_DATA,
  SALES_PERFORMANCE_MONTHLY,
} from '../data/demoData';
import { formatCurrency, formatDate } from '../utils/formatters';

const ICON_MAP = {
  DollarSign,
  Users,
  ShoppingBag,
  Activity,
};

const ACTIVITY_STYLES = {
  payment: { icon: CreditCard, bg: 'var(--status-success-soft)', color: 'var(--status-success)' },
  user: { icon: UserPlus, bg: 'var(--accent-secondary-soft)', color: 'var(--accent-secondary)' },
  order: { icon: CheckCircle2, bg: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' },
  subscription: { icon: Sparkles, bg: 'var(--status-warning-soft)', color: 'var(--status-warning)' },
};

function CustomTooltip({ active, payload, label, isCurrency = true }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            color: 'var(--text-secondary)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: entry.color,
              }}
            />
            {entry.name}
          </span>
          <strong style={{ color: 'var(--text-main)' }}>
            {isCurrency ? formatCurrency(entry.value) : entry.value.toLocaleString()}
          </strong>
        </div>
      ))}
    </div>
  );
}

export default function OverviewPage() {
  const { profile, transactions, activities } = useAppData();
  const [revenueGranularity, setRevenueGranularity] = useState('monthly');

  const revenueData = REVENUE_OVERVIEW_DATA[revenueGranularity] || REVENUE_OVERVIEW_DATA.monthly;
  const recentTransactions = transactions.slice(0, 5);
  const recentActivities = activities.slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Good morning, {profile.name || 'Admin'}</h1>
          <p className="page-subtitle">
            Here&apos;s what&apos;s happening with your business today.
          </p>
        </div>
        <div className="page-actions">
          <span className="badge badge-neutral">Demo Dataset • Updated Today</span>
          <Link to="/analytics" className="btn btn-primary btn-sm">
            Deep Analytics
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="kpi-grid">
        {OVERVIEW_KPIS.map((kpi) => (
          <StatCard
            key={kpi.id}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            trend={kpi.trend}
            comparison={kpi.comparison}
            icon={ICON_MAP[kpi.icon]}
            color={kpi.color}
            sparkline={kpi.sparkline}
          />
        ))}
      </div>

      {/* Primary Charts: Revenue Overview + Revenue by Category */}
      <div className="charts-grid-main">
        <ChartCard
          title="Revenue Overview"
          subtitle="Current period vs. previous baseline"
          action={
            <div className="segmented-group" role="tablist" aria-label="Revenue timeframe">
              {['daily', 'weekly', 'monthly'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  role="tab"
                  aria-selected={revenueGranularity === tf}
                  className={`segmented-btn ${revenueGranularity === tf ? 'active' : ''}`}
                  onClick={() => setRevenueGranularity(tf)}
                >
                  {tf.charAt(0).toUpperCase() + tf.slice(1)}
                </button>
              ))}
            </div>
          }
        >
          <div className="chart-body-box">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="nexaRevenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis
                  dataKey="label"
                  stroke="var(--chart-axis)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--chart-axis)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
                />
                <Tooltip content={<CustomTooltip isCurrency />} />
                <Area
                  type="monotone"
                  dataKey="previous"
                  name="Previous"
                  stroke="#22D3EE"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fill="none"
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#8B5CF6"
                  strokeWidth={2.5}
                  fill="url(#nexaRevenueFill)"
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Revenue by Category" subtitle="Distribution across product tiers">
          <div style={{ padding: '4px 18px 18px' }}>
            <div style={{ width: '100%', height: 190 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={REVENUE_BY_CATEGORY}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={54}
                    outerRadius={78}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {REVENUE_BY_CATEGORY.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 10,
                      color: 'var(--text-main)',
                      fontSize: 12.5,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="donut-legend">
              {REVENUE_BY_CATEGORY.map((cat) => (
                <div key={cat.name} className="donut-legend-row">
                  <span className="donut-legend-left">
                    <span
                      className="donut-legend-swatch"
                      style={{ backgroundColor: cat.color }}
                    />
                    {cat.name}
                  </span>
                  <strong>{cat.percentage}%</strong>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Sales Performance Bar Chart */}
      <ChartCard title="Sales Performance" subtitle="Monthly closed orders vs. revenue target">
        <div className="chart-body-box" style={{ height: 250 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={SALES_PERFORMANCE_MONTHLY}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              barGap={6}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="var(--chart-axis)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--chart-axis)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip isCurrency={false} />} />
              <Bar dataKey="target" name="Target Orders" fill="#282D3A" radius={[6, 6, 0, 0]} maxBarSize={28} />
              <Bar dataKey="sales" name="Completed Orders" fill="#8B5CF6" radius={[6, 6, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      {/* Recent Transactions + Recent Activity */}
      <div className="charts-grid-bottom">
        <section className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Recent Transactions</h3>
              <p className="card-subtitle">Latest customer settlements & invoices</p>
            </div>
            <Link to="/transactions" className="btn btn-secondary btn-sm">
              View All
            </Link>
          </div>
          <div className="table-container">
            <table className="data-table" style={{ minWidth: 540 }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="mono" style={{ fontWeight: 600 }}>
                      {tx.id}
                    </td>
                    <td>{tx.customer}</td>
                    <td className="text-secondary">{tx.product}</td>
                    <td className="text-secondary">{formatDate(tx.date)}</td>
                    <td style={{ fontWeight: 600 }}>{formatCurrency(tx.amount)}</td>
                    <td>
                      <Badge>{tx.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Recent Activity</h3>
              <p className="card-subtitle">Live workspace audit & billing events</p>
            </div>
          </div>
          <div className="activity-list">
            {recentActivities.map((item) => {
              const cfg = ACTIVITY_STYLES[item.type] || ACTIVITY_STYLES.order;
              const Icon = cfg.icon;
              return (
                <div key={item.id} className="activity-item">
                  <div
                    className="activity-icon"
                    style={{ backgroundColor: cfg.bg, color: cfg.color }}
                  >
                    <Icon size={16} />
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="activity-text">{item.title}</div>
                    <div className="activity-sub">{item.description}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
                      {item.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
