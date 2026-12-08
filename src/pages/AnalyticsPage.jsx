import { useState } from 'react';
import {
  Activity,
  DollarSign,
  Globe,
  MonitorSmartphone,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/common/ChartCard';
import FilterDropdown from '../components/common/FilterDropdown';
import StatCard from '../components/common/StatCard';
import { useAppData } from '../context/AppDataContext';
import { ANALYTICS_DATASETS } from '../data/demoData';
import { formatCurrency, formatNumber } from '../utils/formatters';

function AnalyticsTooltip({ active, payload, label, formatMode = 'number' }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map((entry) => {
        let formatted = entry.value;
        if (formatMode === 'currency') formatted = formatCurrency(entry.value);
        else if (formatMode === 'percent') formatted = `${entry.value}%`;
        else formatted = formatNumber(entry.value);
        return (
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
            <strong style={{ color: 'var(--text-main)' }}>{formatted}</strong>
          </div>
        );
      })}
    </div>
  );
}

export default function AnalyticsPage() {
  const { dateRange, setDateRange } = useAppData();
  const [granularity, setGranularity] = useState('weekly');
  const [comparePrevious, setComparePrevious] = useState(true);

  const dataset = ANALYTICS_DATASETS[dateRange] || ANALYTICS_DATASETS['30d'];
  const series = dataset.series[granularity] || dataset.series.weekly;
  const { summary, trafficSources, devices, geographics } = dataset;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics & Performance</h1>
          <p className="page-subtitle">
            Cross-channel revenue, acquisition cohorts, conversion tracking, and regional demand.
          </p>
        </div>

        <div className="page-actions">
          <button
            type="button"
            className={`btn btn-sm ${comparePrevious ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setComparePrevious((prev) => !prev)}
          >
            {comparePrevious ? 'Comparing Previous Period' : 'Compare Previous Period'}
          </button>

          <FilterDropdown
            value={dateRange}
            onChange={setDateRange}
            ariaLabel="Analytics date range"
            options={[
              { value: '7d', label: 'Last 7 days' },
              { value: '30d', label: 'Last 30 days' },
              { value: '90d', label: 'Last 90 days' },
              { value: '12m', label: 'Last 12 months' },
            ]}
          />

          <div className="segmented-group" role="tablist" aria-label="Analytics granularity">
            {['daily', 'weekly', 'monthly'].map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={granularity === g}
                className={`segmented-btn ${granularity === g ? 'active' : ''}`}
                onClick={() => setGranularity(g)}
              >
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="kpi-grid">
        <StatCard
          label="Period Revenue"
          value={formatCurrency(summary.revenue)}
          change={summary.revenueChange}
          trend="up"
          comparison={`Window: ${dateRange.toUpperCase()}`}
          icon={DollarSign}
          color="purple"
          sparkline={series.map((d) => d.revenue)}
        />
        <StatCard
          label="New Users Acquired"
          value={formatNumber(summary.newUsers)}
          change={summary.usersChange}
          trend="up"
          comparison="vs. prior period"
          icon={Users}
          color="cyan"
          sparkline={series.map((d) => d.users)}
        />
        <StatCard
          label="Conversion Rate"
          value={`${summary.conversionRate}%`}
          change={summary.conversionChange}
          trend="up"
          comparison="Checkout funnel"
          icon={Activity}
          color="green"
          sparkline={series.map((d) => d.conversion)}
        />
        <StatCard
          label="Avg. Order Value"
          value={formatCurrency(summary.avgOrderValue)}
          change={summary.aovChange}
          trend="up"
          comparison="Per settled invoice"
          icon={TrendingUp}
          color="amber"
          sparkline={[172, 178, 181, 185, 190, summary.avgOrderValue]}
        />
      </div>

      {/* Revenue Analytics & User Growth */}
      <div className="analytics-grid-2">
        <ChartCard
          title="Revenue Analytics"
          subtitle={`${granularity.charAt(0).toUpperCase() + granularity.slice(1)} revenue vs. previous period`}
        >
          <div className="chart-body-box">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="analyticsRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" stroke="var(--chart-axis)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="var(--chart-axis)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
                />
                <Tooltip content={<AnalyticsTooltip formatMode="currency" />} />
                {comparePrevious && (
                  <Area
                    type="monotone"
                    dataKey="prevRevenue"
                    name="Previous Period"
                    stroke="#64748B"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fill="none"
                  />
                )}
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Current Revenue"
                  stroke="#8B5CF6"
                  strokeWidth={2.5}
                  fill="url(#analyticsRevGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="User Growth Analytics"
          subtitle="New user signups compared with prior interval"
        >
          <div className="chart-body-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" stroke="var(--chart-axis)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--chart-axis)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<AnalyticsTooltip formatMode="number" />} />
                {comparePrevious && (
                  <Bar
                    dataKey="prevUsers"
                    name="Previous Users"
                    fill="#282D3A"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={24}
                  />
                )}
                <Bar
                  dataKey="users"
                  name="New Users"
                  fill="#22D3EE"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Conversion Tracking */}
      <div style={{ marginBottom: 20 }}>
        <ChartCard
          title="Conversion Rate Tracking"
          subtitle="Visitor-to-paid conversion percentage over selected window"
        >
          <div className="chart-body-box" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series} margin={{ top: 10, right: 14, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" stroke="var(--chart-axis)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="var(--chart-axis)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  domain={['auto', 'auto']}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip content={<AnalyticsTooltip formatMode="percent" />} />
                {comparePrevious && (
                  <Line
                    type="monotone"
                    dataKey="prevConversion"
                    name="Previous Conversion"
                    stroke="#64748B"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                  />
                )}
                <Line
                  type="monotone"
                  dataKey="conversion"
                  name="Conversion Rate"
                  stroke="#22C55E"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#22C55E' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Traffic Sources, Device Breakdown, Geographic Performance */}
      <div className="analytics-grid-3">
        <ChartCard title="Traffic Sources" subtitle="Acquisition share by channel">
          <div className="progress-list">
            {trafficSources.map((item) => (
              <div key={item.source}>
                <div className="progress-row-head">
                  <span style={{ fontWeight: 500 }}>{item.source}</span>
                  <span className="text-secondary">
                    {formatNumber(item.visitors)} ({item.share}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.share}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title="Device Breakdown"
          subtitle="Sessions by client form factor"
          action={<MonitorSmartphone size={18} className="text-muted" />}
        >
          <div style={{ padding: '4px 18px 18px' }}>
            <div style={{ width: '100%', height: 175 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={devices}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={70}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {devices.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => `${v}%`}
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
              {devices.map((d) => (
                <div key={d.name} className="donut-legend-row">
                  <span className="donut-legend-left">
                    <span className="donut-legend-swatch" style={{ backgroundColor: d.color }} />
                    {d.name}
                  </span>
                  <strong>{d.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        <ChartCard
          title="Geographic Performance"
          subtitle="Revenue & expansion by region"
          action={<Globe size={18} className="text-muted" />}
        >
          <div className="progress-list">
            {geographics.map((geo) => (
              <div key={geo.region}>
                <div className="progress-row-head">
                  <div>
                    <div style={{ fontWeight: 600 }}>{geo.region}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {formatNumber(geo.users)} users
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 600 }}>{formatCurrency(geo.revenue)}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--status-success)' }}>{geo.growth}</div>
                  </div>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${geo.share}%`,
                      background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
