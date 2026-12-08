// Realistic static demo datasets for Nexa Analytics (not connected to live external systems)

export const OVERVIEW_KPIS = [
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '$48,294.00',
    change: '+12.8%',
    trend: 'up',
    comparison: 'vs. last month ($42,814)',
    icon: 'DollarSign',
    color: 'purple',
    sparkline: [32, 36, 34, 41, 39, 45, 48],
  },
  {
    id: 'users',
    label: 'Total Users',
    value: '12,840',
    change: '+8.4%',
    trend: 'up',
    comparison: 'vs. last month (11,845)',
    icon: 'Users',
    color: 'cyan',
    sparkline: [98, 102, 108, 112, 118, 124, 128],
  },
  {
    id: 'orders',
    label: 'Total Orders',
    value: '3,642',
    change: '+16.2%',
    trend: 'up',
    comparison: 'vs. last month (3,134)',
    icon: 'ShoppingBag',
    color: 'green',
    sparkline: [22, 25, 24, 29, 31, 33, 36],
  },
  {
    id: 'conversion',
    label: 'Conversion Rate',
    value: '4.82%',
    change: '+2.1%',
    trend: 'up',
    comparison: 'vs. last month (4.72%)',
    icon: 'Activity',
    color: 'amber',
    sparkline: [4.1, 4.3, 4.2, 4.5, 4.6, 4.7, 4.82],
  },
];

export const REVENUE_OVERVIEW_DATA = {
  daily: [
    { label: 'Mon', revenue: 5420, previous: 4890 },
    { label: 'Tue', revenue: 6180, previous: 5340 },
    { label: 'Wed', revenue: 5890, previous: 5620 },
    { label: 'Thu', revenue: 7240, previous: 6110 },
    { label: 'Fri', revenue: 8120, previous: 6950 },
    { label: 'Sat', revenue: 7650, previous: 6780 },
    { label: 'Sun', revenue: 7794, previous: 7124 },
  ],
  weekly: [
    { label: 'Wk 1', revenue: 10420, previous: 9120 },
    { label: 'Wk 2', revenue: 11890, previous: 10240 },
    { label: 'Wk 3', revenue: 12340, previous: 11100 },
    { label: 'Wk 4', revenue: 13644, previous: 12354 },
  ],
  monthly: [
    { label: 'Jul', revenue: 31200, previous: 27400 },
    { label: 'Aug', revenue: 34800, previous: 29800 },
    { label: 'Sep', revenue: 36900, previous: 32100 },
    { label: 'Oct', revenue: 40150, previous: 35600 },
    { label: 'Nov', revenue: 42814, previous: 38200 },
    { label: 'Dec', revenue: 48294, previous: 42814 },
  ],
};

export const REVENUE_BY_CATEGORY = [
  { name: 'Enterprise SaaS', value: 21249, percentage: 44, color: '#8B5CF6' },
  { name: 'Growth Subscriptions', value: 13522, percentage: 28, color: '#22D3EE' },
  { name: 'API & Data Packs', value: 8210, percentage: 17, color: '#22C55E' },
  { name: 'Advisory Add-ons', value: 5313, percentage: 11, color: '#F59E0B' },
];

export const SALES_PERFORMANCE_MONTHLY = [
  { month: 'Jul', sales: 2480, target: 2300 },
  { month: 'Aug', sales: 2790, target: 2600 },
  { month: 'Sep', sales: 2910, target: 2800 },
  { month: 'Oct', sales: 3180, target: 3000 },
  { month: 'Nov', sales: 3390, target: 3200 },
  { month: 'Dec', sales: 3642, target: 3450 },
];

export const INITIAL_ACTIVITY = [
  {
    id: 'act-1',
    type: 'payment',
    title: 'Payment received from Northstar Labs',
    description: '$2,490.00 • Nexa Enterprise Suite',
    time: '4 mins ago',
  },
  {
    id: 'act-2',
    type: 'user',
    title: 'New user registration: Elena Rostova',
    description: 'Role assigned: Senior Analyst',
    time: '19 mins ago',
  },
  {
    id: 'act-3',
    type: 'order',
    title: 'Order #NX-8490 completed',
    description: 'Growth Plan Annual • 12 seats provisioned',
    time: '42 mins ago',
  },
  {
    id: 'act-4',
    type: 'subscription',
    title: 'Subscription upgraded by Veloce Cloud',
    description: 'Starter Tier → Enterprise Tier (+$1,200/mo)',
    time: '1 hr ago',
  },
  {
    id: 'act-5',
    type: 'payment',
    title: 'Invoice #NX-8487 settled via Stripe ACH',
    description: '$890.00 • API Telemetry Add-on',
    time: '3 hrs ago',
  },
];

export const ANALYTICS_DATASETS = {
  '7d': {
    summary: {
      revenue: 12480,
      revenueChange: '+9.4%',
      newUsers: 412,
      usersChange: '+11.2%',
      conversionRate: 4.94,
      conversionChange: '+0.38%',
      avgOrderValue: 184.5,
      aovChange: '+4.1%',
    },
    trafficSources: [
      { source: 'Organic Search', visitors: 14200, share: 42, color: '#8B5CF6' },
      { source: 'Direct & Bookmarks', visitors: 8450, share: 25, color: '#22D3EE' },
      { source: 'Partner Referrals', visitors: 6080, share: 18, color: '#22C55E' },
      { source: 'Social & Community', visitors: 5070, share: 15, color: '#F59E0B' },
    ],
    devices: [
      { name: 'Desktop', value: 64, color: '#8B5CF6' },
      { name: 'Mobile', value: 27, color: '#22D3EE' },
      { name: 'Tablet', value: 9, color: '#22C55E' },
    ],
    geographics: [
      { region: 'North America', revenue: 5490, users: 185, growth: '+12.4%', share: 44 },
      { region: 'Europe (EMEA)', revenue: 3620, users: 118, growth: '+9.1%', share: 29 },
      { region: 'Asia Pacific', revenue: 2370, users: 76, growth: '+15.8%', share: 19 },
      { region: 'Latin America', revenue: 1000, users: 33, growth: '+6.2%', share: 8 },
    ],
    series: {
      daily: [
        { label: 'Dec 02', revenue: 1540, prevRevenue: 1380, users: 51, prevUsers: 45, conversion: 4.6, prevConversion: 4.3 },
        { label: 'Dec 03', revenue: 1690, prevRevenue: 1520, users: 56, prevUsers: 49, conversion: 4.7, prevConversion: 4.4 },
        { label: 'Dec 04', revenue: 1620, prevRevenue: 1490, users: 54, prevUsers: 51, conversion: 4.8, prevConversion: 4.5 },
        { label: 'Dec 05', revenue: 1840, prevRevenue: 1610, users: 62, prevUsers: 53, conversion: 5.0, prevConversion: 4.5 },
        { label: 'Dec 06', revenue: 1960, prevRevenue: 1750, users: 65, prevUsers: 58, conversion: 5.1, prevConversion: 4.6 },
        { label: 'Dec 07', revenue: 1890, prevRevenue: 1780, users: 61, prevUsers: 56, conversion: 5.0, prevConversion: 4.7 },
        { label: 'Dec 08', revenue: 1940, prevRevenue: 1870, users: 63, prevUsers: 58, conversion: 5.2, prevConversion: 4.8 },
      ],
      weekly: [
        { label: 'Prev Wk', revenue: 11400, prevRevenue: 10200, users: 370, prevUsers: 335, conversion: 4.56, prevConversion: 4.28 },
        { label: 'Current Wk', revenue: 12480, prevRevenue: 11400, users: 412, prevUsers: 370, conversion: 4.94, prevConversion: 4.56 },
      ],
      monthly: [
        { label: 'Nov', revenue: 42814, prevRevenue: 38200, users: 1490, prevUsers: 1310, conversion: 4.62, prevConversion: 4.41 },
        { label: 'Dec (MTD)', revenue: 12480, prevRevenue: 11400, users: 412, prevUsers: 370, conversion: 4.94, prevConversion: 4.56 },
      ],
    },
  },
  '30d': {
    summary: {
      revenue: 48294,
      revenueChange: '+12.8%',
      newUsers: 1640,
      usersChange: '+8.4%',
      conversionRate: 4.82,
      conversionChange: '+2.1%',
      avgOrderValue: 196.4,
      aovChange: '+5.3%',
    },
    trafficSources: [
      { source: 'Organic Search', visitors: 54800, share: 41, color: '#8B5CF6' },
      { source: 'Direct & Bookmarks', visitors: 34750, share: 26, color: '#22D3EE' },
      { source: 'Partner Referrals', visitors: 25400, share: 19, color: '#22C55E' },
      { source: 'Social & Community', visitors: 18700, share: 14, color: '#F59E0B' },
    ],
    devices: [
      { name: 'Desktop', value: 62, color: '#8B5CF6' },
      { name: 'Mobile', value: 29, color: '#22D3EE' },
      { name: 'Tablet', value: 9, color: '#22C55E' },
    ],
    geographics: [
      { region: 'North America', revenue: 21732, users: 738, growth: '+14.2%', share: 45 },
      { region: 'Europe (EMEA)', revenue: 14005, users: 476, growth: '+10.6%', share: 29 },
      { region: 'Asia Pacific', revenue: 8693, users: 295, growth: '+18.4%', share: 18 },
      { region: 'Latin America', revenue: 3864, users: 131, growth: '+7.5%', share: 8 },
    ],
    series: {
      daily: [
        { label: 'D1-D5', revenue: 6940, prevRevenue: 6100, users: 240, prevUsers: 210, conversion: 4.5, prevConversion: 4.2 },
        { label: 'D6-D10', revenue: 7420, prevRevenue: 6580, users: 258, prevUsers: 235, conversion: 4.6, prevConversion: 4.3 },
        { label: 'D11-D15', revenue: 7890, prevRevenue: 7020, users: 270, prevUsers: 248, conversion: 4.8, prevConversion: 4.4 },
        { label: 'D16-D20', revenue: 8250, prevRevenue: 7340, users: 282, prevUsers: 260, conversion: 4.9, prevConversion: 4.5 },
        { label: 'D21-D25', revenue: 8690, prevRevenue: 7710, users: 291, prevUsers: 272, conversion: 5.0, prevConversion: 4.6 },
        { label: 'D26-D30', revenue: 9104, prevRevenue: 8064, users: 299, prevUsers: 285, conversion: 5.1, prevConversion: 4.7 },
      ],
      weekly: [
        { label: 'Week 1', revenue: 10420, prevRevenue: 9120, users: 368, prevUsers: 334, conversion: 4.58, prevConversion: 4.32 },
        { label: 'Week 2', revenue: 11890, prevRevenue: 10240, users: 398, prevUsers: 365, conversion: 4.74, prevConversion: 4.45 },
        { label: 'Week 3', revenue: 12340, prevRevenue: 11100, users: 422, prevUsers: 392, conversion: 4.89, prevConversion: 4.58 },
        { label: 'Week 4', revenue: 13644, prevRevenue: 12354, users: 452, prevUsers: 419, conversion: 5.07, prevConversion: 4.72 },
      ],
      monthly: [
        { label: 'Sep', revenue: 36900, prevRevenue: 32100, users: 1290, prevUsers: 1150, conversion: 4.42, prevConversion: 4.18 },
        { label: 'Oct', revenue: 40150, prevRevenue: 35600, users: 1410, prevUsers: 1260, conversion: 4.58, prevConversion: 4.31 },
        { label: 'Nov', revenue: 42814, prevRevenue: 38200, users: 1512, prevUsers: 1390, conversion: 4.72, prevConversion: 4.48 },
        { label: 'Dec', revenue: 48294, prevRevenue: 42814, users: 1640, prevUsers: 1512, conversion: 4.82, prevConversion: 4.72 },
      ],
    },
  },
  '90d': {
    summary: {
      revenue: 131258,
      revenueChange: '+15.4%',
      newUsers: 4562,
      usersChange: '+13.6%',
      conversionRate: 4.71,
      conversionChange: '+1.9%',
      avgOrderValue: 191.8,
      aovChange: '+4.8%',
    },
    trafficSources: [
      { source: 'Organic Search', visitors: 156400, share: 43, color: '#8B5CF6' },
      { source: 'Direct & Bookmarks', visitors: 91000, share: 25, color: '#22D3EE' },
      { source: 'Partner Referrals', visitors: 65500, share: 18, color: '#22C55E' },
      { source: 'Social & Community', visitors: 50900, share: 14, color: '#F59E0B' },
    ],
    devices: [
      { name: 'Desktop', value: 65, color: '#8B5CF6' },
      { name: 'Mobile', value: 26, color: '#22D3EE' },
      { name: 'Tablet', value: 9, color: '#22C55E' },
    ],
    geographics: [
      { region: 'North America', revenue: 59066, users: 2053, growth: '+16.1%', share: 45 },
      { region: 'Europe (EMEA)', revenue: 36752, users: 1277, growth: '+12.4%', share: 28 },
      { region: 'Asia Pacific', revenue: 24939, users: 867, growth: '+19.8%', share: 19 },
      { region: 'Latin America', revenue: 10501, users: 365, growth: '+8.9%', share: 8 },
    ],
    series: {
      daily: [
        { label: 'Oct W1-2', revenue: 19200, prevRevenue: 16800, users: 680, prevUsers: 605, conversion: 4.48, prevConversion: 4.21 },
        { label: 'Oct W3-4', revenue: 20950, prevRevenue: 18800, users: 730, prevUsers: 655, conversion: 4.59, prevConversion: 4.33 },
        { label: 'Nov W1-2', revenue: 20800, prevRevenue: 18600, users: 742, prevUsers: 680, conversion: 4.65, prevConversion: 4.42 },
        { label: 'Nov W3-4', revenue: 22014, prevRevenue: 19600, users: 770, prevUsers: 710, conversion: 4.74, prevConversion: 4.51 },
        { label: 'Dec W1-2', revenue: 23410, prevRevenue: 20400, users: 805, prevUsers: 745, conversion: 4.80, prevConversion: 4.59 },
        { label: 'Dec W3-4', revenue: 24884, prevRevenue: 22414, users: 835, prevUsers: 767, conversion: 4.89, prevConversion: 4.68 },
      ],
      weekly: [
        { label: 'Wk 1-3', revenue: 29400, prevRevenue: 25400, users: 1020, prevUsers: 910, conversion: 4.5, prevConversion: 4.2 },
        { label: 'Wk 4-6', revenue: 31800, prevRevenue: 27900, users: 1110, prevUsers: 990, conversion: 4.64, prevConversion: 4.35 },
        { label: 'Wk 7-9', revenue: 33900, prevRevenue: 29600, users: 1185, prevUsers: 1045, conversion: 4.76, prevConversion: 4.49 },
        { label: 'Wk 10-12', revenue: 36158, prevRevenue: 31850, users: 1247, prevUsers: 1120, conversion: 4.92, prevConversion: 4.61 },
      ],
      monthly: [
        { label: 'October', revenue: 40150, prevRevenue: 35600, users: 1410, prevUsers: 1260, conversion: 4.54, prevConversion: 4.28 },
        { label: 'November', revenue: 42814, prevRevenue: 38200, users: 1512, prevUsers: 1390, conversion: 4.72, prevConversion: 4.48 },
        { label: 'December', revenue: 48294, prevRevenue: 42814, users: 1640, prevUsers: 1512, conversion: 4.82, prevConversion: 4.66 },
      ],
    },
  },
  '12m': {
    summary: {
      revenue: 468420,
      revenueChange: '+24.6%',
      newUsers: 12840,
      usersChange: '+19.2%',
      conversionRate: 4.58,
      conversionChange: '+0.64%',
      avgOrderValue: 188.2,
      aovChange: '+6.7%',
    },
    trafficSources: [
      { source: 'Organic Search', visitors: 598000, share: 44, color: '#8B5CF6' },
      { source: 'Direct & Bookmarks', visitors: 326000, share: 24, color: '#22D3EE' },
      { source: 'Partner Referrals', visitors: 258000, share: 19, color: '#22C55E' },
      { source: 'Social & Community', visitors: 176800, share: 13, color: '#F59E0B' },
    ],
    devices: [
      { name: 'Desktop', value: 66, color: '#8B5CF6' },
      { name: 'Mobile', value: 25, color: '#22D3EE' },
      { name: 'Tablet', value: 9, color: '#22C55E' },
    ],
    geographics: [
      { region: 'North America', revenue: 215473, users: 5906, growth: '+25.4%', share: 46 },
      { region: 'Europe (EMEA)', revenue: 131158, users: 3595, growth: '+21.1%', share: 28 },
      { region: 'Asia Pacific', revenue: 84316, users: 2311, growth: '+29.7%', share: 18 },
      { region: 'Latin America', revenue: 37473, users: 1028, growth: '+14.3%', share: 8 },
    ],
    series: {
      daily: [
        { label: 'Q1 Avg', revenue: 32400, prevRevenue: 26100, users: 890, prevUsers: 740, conversion: 4.21, prevConversion: 3.85 },
        { label: 'Q2 Avg', revenue: 36800, prevRevenue: 29400, users: 1020, prevUsers: 845, conversion: 4.42, prevConversion: 3.98 },
        { label: 'Q3 Avg', revenue: 40200, prevRevenue: 32800, users: 1140, prevUsers: 960, conversion: 4.61, prevConversion: 4.15 },
        { label: 'Q4 Avg', revenue: 46740, prevRevenue: 37200, users: 1320, prevUsers: 1110, conversion: 4.82, prevConversion: 4.38 },
      ],
      weekly: [
        { label: 'Q1', revenue: 97200, prevRevenue: 78300, users: 2670, prevUsers: 2220, conversion: 4.21, prevConversion: 3.85 },
        { label: 'Q2', revenue: 110400, prevRevenue: 88200, users: 3060, prevUsers: 2535, conversion: 4.42, prevConversion: 3.98 },
        { label: 'Q3', revenue: 129562, prevRevenue: 98400, users: 3420, prevUsers: 2880, conversion: 4.61, prevConversion: 4.15 },
        { label: 'Q4', revenue: 131258, prevRevenue: 111600, users: 3690, prevUsers: 3330, conversion: 4.82, prevConversion: 4.38 },
      ],
      monthly: [
        { label: 'Jan', revenue: 29400, prevRevenue: 23800, users: 820, prevUsers: 690, conversion: 4.12, prevConversion: 3.78 },
        { label: 'Feb', revenue: 31200, prevRevenue: 25100, users: 865, prevUsers: 720, conversion: 4.19, prevConversion: 3.84 },
        { label: 'Mar', revenue: 33800, prevRevenue: 27400, users: 920, prevUsers: 775, conversion: 4.28, prevConversion: 3.92 },
        { label: 'Apr', revenue: 35100, prevRevenue: 28900, users: 975, prevUsers: 810, conversion: 4.36, prevConversion: 3.96 },
        { label: 'May', revenue: 36900, prevRevenue: 30200, users: 1015, prevUsers: 850, conversion: 4.44, prevConversion: 4.02 },
        { label: 'Jun', revenue: 38400, prevRevenue: 31400, users: 1070, prevUsers: 895, conversion: 4.49, prevConversion: 4.09 },
        { label: 'Jul', revenue: 39200, prevRevenue: 32600, users: 1110, prevUsers: 930, conversion: 4.53, prevConversion: 4.14 },
        { label: 'Aug', revenue: 41400, prevRevenue: 34100, users: 1165, prevUsers: 985, conversion: 4.59, prevConversion: 4.19 },
        { label: 'Sep', revenue: 41762, prevRevenue: 35200, users: 1210, prevUsers: 1020, conversion: 4.65, prevConversion: 4.25 },
        { label: 'Oct', revenue: 40150, prevRevenue: 35600, users: 1190, prevUsers: 1060, conversion: 4.58, prevConversion: 4.31 },
        { label: 'Nov', revenue: 42814, prevRevenue: 38200, users: 1245, prevUsers: 1140, conversion: 4.72, prevConversion: 4.48 },
        { label: 'Dec', revenue: 48294, prevRevenue: 42814, users: 1255, prevUsers: 1190, conversion: 4.82, prevConversion: 4.66 },
      ],
    },
  },
};

export const INITIAL_USERS = [
  { id: 'usr-101', name: 'Elena Rostova', email: 'elena.rostova@northstar.io', role: 'Admin', status: 'Active', registeredAt: '2026-11-28' },
  { id: 'usr-102', name: 'Marcus Vance', email: 'm.vance@velocecloud.com', role: 'Analyst', status: 'Active', registeredAt: '2026-11-24' },
  { id: 'usr-103', name: 'Aria Takahashi', email: 'aria@kinetix.dev', role: 'Editor', status: 'Active', registeredAt: '2026-11-19' },
  { id: 'usr-104', name: 'Daniel Okafor', email: 'daniel.okafor@finledger.co', role: 'Analyst', status: 'Pending', registeredAt: '2026-11-15' },
  { id: 'usr-105', name: 'Clara Lindqvist', email: 'clara@nordicops.se', role: 'Viewer', status: 'Active', registeredAt: '2026-11-11' },
  { id: 'usr-106', name: 'Julian Mercer', email: 'jmercer@quantumdata.ai', role: 'Admin', status: 'Active', registeredAt: '2026-11-04' },
  { id: 'usr-107', name: 'Priya Nair', email: 'priya.nair@scalegrid.in', role: 'Analyst', status: 'Inactive', registeredAt: '2026-10-29' },
  { id: 'usr-108', name: 'Lucas Fernandez', email: 'lucas@solarisbi.es', role: 'Editor', status: 'Active', registeredAt: '2026-10-21' },
  { id: 'usr-109', name: 'Hannah Abbott', email: 'hannah@brightpath.uk', role: 'Viewer', status: 'Active', registeredAt: '2026-10-16' },
  { id: 'usr-110', name: 'Noah Goldstein', email: 'noah@apexmetrics.us', role: 'Analyst', status: 'Active', registeredAt: '2026-10-08' },
  { id: 'usr-111', name: 'Sofia Rossi', email: 'sofia.rossi@milanoanalytics.it', role: 'Editor', status: 'Inactive', registeredAt: '2026-09-27' },
  { id: 'usr-112', name: 'Ethan Gallagher', email: 'ethan@dublincloud.ie', role: 'Viewer', status: 'Pending', registeredAt: '2026-09-18' },
];

export const INITIAL_TRANSACTIONS = [
  { id: 'NX-8492', customer: 'Northstar Labs', customerEmail: 'billing@northstar.io', product: 'Nexa Enterprise Suite', date: '2026-12-08', amount: 2490.0, method: 'Stripe ACH', status: 'Completed' },
  { id: 'NX-8491', customer: 'Veloce Cloud', customerEmail: 'finance@velocecloud.com', product: 'Growth Plan Annual', date: '2026-12-07', amount: 1200.0, method: 'Visa •••• 4242', status: 'Completed' },
  { id: 'NX-8490', customer: 'Kinetix Systems', customerEmail: 'ap@kinetix.dev', product: 'Team Seats (x12)', date: '2026-12-06', amount: 588.0, method: 'Mastercard •••• 8819', status: 'Completed' },
  { id: 'NX-8489', customer: 'FinLedger Corp', customerEmail: 'ops@finledger.co', product: 'API Telemetry Add-on', date: '2026-12-05', amount: 890.0, method: 'Stripe ACH', status: 'Pending' },
  { id: 'NX-8488', customer: 'NordicOps AB', customerEmail: 'accounts@nordicops.se', product: 'Starter Plan Monthly', date: '2026-12-04', amount: 149.0, method: 'PayPal', status: 'Completed' },
  { id: 'NX-8487', customer: 'QuantumData AI', customerEmail: 'pay@quantumdata.ai', product: 'Nexa Enterprise Suite', date: '2026-12-02', amount: 2490.0, method: 'Visa •••• 9104', status: 'Completed' },
  { id: 'NX-8486', customer: 'ScaleGrid Tech', customerEmail: 'billing@scalegrid.in', product: 'Data Export Pack', date: '2026-11-30', amount: 340.0, method: 'Mastercard •••• 3012', status: 'Failed' },
  { id: 'NX-8485', customer: 'Solaris BI', customerEmail: 'admin@solarisbi.es', product: 'Growth Plan Annual', date: '2026-11-28', amount: 1200.0, method: 'Stripe ACH', status: 'Completed' },
  { id: 'NX-8484', customer: 'BrightPath Ltd', customerEmail: 'finance@brightpath.uk', product: 'Advisory Onboarding', date: '2026-11-25', amount: 650.0, method: 'Visa •••• 5521', status: 'Refunded' },
  { id: 'NX-8483', customer: 'Apex Metrics', customerEmail: 'billing@apexmetrics.us', product: 'Team Seats (x20)', date: '2026-11-22', amount: 980.0, method: 'Visa •••• 1190', status: 'Completed' },
  { id: 'NX-8482', customer: 'Milano Analytics', customerEmail: 'info@milanoanalytics.it', product: 'Starter Plan Monthly', date: '2026-11-19', amount: 149.0, method: 'PayPal', status: 'Completed' },
  { id: 'NX-8481', customer: 'Dublin Cloud', customerEmail: 'ap@dublincloud.ie', product: 'API Telemetry Add-on', date: '2026-11-16', amount: 890.0, method: 'Mastercard •••• 7743', status: 'Pending' },
  { id: 'NX-8480', customer: 'Harborview Retail', customerEmail: 'tech@harborview.com', product: 'Growth Plan Annual', date: '2026-11-12', amount: 1200.0, method: 'Stripe ACH', status: 'Completed' },
  { id: 'NX-8479', customer: 'Cobalt Robotics', customerEmail: 'pay@cobaltrobotics.io', product: 'Nexa Enterprise Suite', date: '2026-11-08', amount: 2490.0, method: 'Visa •••• 6380', status: 'Completed' },
  { id: 'NX-8478', customer: 'Vertex Logistics', customerEmail: 'billing@vertexlog.com', product: 'Data Export Pack', date: '2026-11-03', amount: 340.0, method: 'PayPal', status: 'Failed' },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Enterprise renewal completed',
    message: 'Northstar Labs renewed Nexa Enterprise Suite for $2,490.00.',
    category: 'billing',
    time: '5 minutes ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Conversion milestone reached',
    message: 'Overall checkout conversion rate crossed 4.82% (+2.1% vs last month).',
    category: 'analytics',
    time: '32 minutes ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'New team member added',
    message: 'Elena Rostova joined the workspace with Admin permissions.',
    category: 'users',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 'notif-4',
    title: 'Failed payment alert',
    message: 'Transaction #NX-8486 for ScaleGrid Tech ($340.00) failed card verification.',
    category: 'alert',
    time: '5 hours ago',
    read: true,
  },
  {
    id: 'notif-5',
    title: 'Weekly BI digest ready',
    message: 'Your weekly SaaS revenue and retention report is available for review.',
    category: 'analytics',
    time: '1 day ago',
    read: true,
  },
  {
    id: 'notif-6',
    title: 'Refund processed',
    message: 'Refund of $650.00 issued for BrightPath Ltd (#NX-8484).',
    category: 'billing',
    time: '2 days ago',
    read: true,
  },
];

export const DEFAULT_PROFILE = {
  name: 'Admin',
  email: 'admin@nexa.com',
  role: 'Workspace Owner',
  avatarUrl: '',
};

export const DEFAULT_PREFERENCES = {
  emailNotifications: true,
  activityNotifications: true,
  marketingNotifications: false,
};
