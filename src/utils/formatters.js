export function formatCurrency(amount, compact = false) {
  const value = Number(amount) || 0;
  if (compact && Math.abs(value) >= 1000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(Number(num) || 0);
}

export function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'NA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function exportToCSV(filename, rows, columns) {
  if (!rows || rows.length === 0) return false;

  const headers = columns.map((col) => `"${String(col.label).replace(/"/g, '""')}"`).join(',');
  const csvRows = rows.map((row) =>
    columns
      .map((col) => {
        const raw = typeof col.accessor === 'function' ? col.accessor(row) : row[col.key];
        const safe = raw === null || raw === undefined ? '' : String(raw);
        return `"${safe.replace(/"/g, '""')}"`;
      })
      .join(',')
  );

  const csvContent = [headers, ...csvRows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}
