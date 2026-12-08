import { useMemo, useState } from 'react';
import { CreditCard, Download, Eye } from 'lucide-react';
import Badge from '../components/common/Badge';
import DataTable from '../components/common/DataTable';
import FilterDropdown from '../components/common/FilterDropdown';
import Pagination from '../components/common/Pagination';
import SearchBar from '../components/common/SearchBar';
import TransactionDetails from '../components/transactions/TransactionDetails';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { exportToCSV, formatCurrency, formatDate } from '../utils/formatters';

const PAGE_SIZE = 7;

export default function TransactionsPage() {
  const { transactions } = useAppData();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 180);
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('all');
  const [sortKey, setSortKey] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState(null);

  const filteredAndSorted = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const referenceDate = new Date('2026-12-08T00:00:00');

    const filtered = transactions.filter((tx) => {
      const matchesQuery =
        !q ||
        tx.id.toLowerCase().includes(q) ||
        tx.customer.toLowerCase().includes(q) ||
        tx.product.toLowerCase().includes(q) ||
        tx.method.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'All' || tx.status === statusFilter;

      let matchesDate = true;
      if (dateFilter !== 'all') {
        const txDate = new Date(`${tx.date}T00:00:00`);
        const diffDays = (referenceDate - txDate) / (1000 * 60 * 60 * 24);
        if (dateFilter === '7d') matchesDate = diffDays <= 7;
        else if (dateFilter === '30d') matchesDate = diffDays <= 30;
      }

      return matchesQuery && matchesStatus && matchesDate;
    });

    return [...filtered].sort((a, b) => {
      if (sortKey === 'amount') {
        return sortDirection === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
      const valA = String(a[sortKey] || '');
      const valB = String(b[sortKey] || '');
      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [transactions, debouncedSearch, statusFilter, dateFilter, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedTx = filteredAndSorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection(key === 'amount' || key === 'date' ? 'desc' : 'asc');
    }
  };

  const handleExportCSV = () => {
    const exported = exportToCSV('nexa-transactions.csv', filteredAndSorted, [
      { key: 'id', label: 'Transaction ID' },
      { key: 'customer', label: 'Customer' },
      { key: 'product', label: 'Product' },
      { key: 'date', label: 'Date' },
      { key: 'amount', label: 'Amount (USD)' },
      { key: 'method', label: 'Payment Method' },
      { key: 'status', label: 'Status' },
    ]);

    if (exported) {
      addToast({
        title: 'CSV Exported',
        message: `Downloaded ${filteredAndSorted.length} transactions to nexa-transactions.csv.`,
        type: 'success',
      });
    } else {
      addToast({
        title: 'Nothing to export',
        message: 'No transactions match the current filter.',
        type: 'warning',
      });
    }
  };

  const columns = [
    {
      key: 'id',
      label: 'Transaction ID',
      render: (row) => (
        <span className="mono" style={{ fontWeight: 600 }}>
          {row.id}
        </span>
      ),
    },
    {
      key: 'customer',
      label: 'Customer',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 500 }}>{row.customer}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{row.customerEmail}</div>
        </div>
      ),
    },
    {
      key: 'product',
      label: 'Product',
      render: (row) => <span className="text-secondary">{row.product}</span>,
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (row) => <span className="text-secondary">{formatDate(row.date)}</span>,
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (row) => <span style={{ fontWeight: 600 }}>{formatCurrency(row.amount)}</span>,
    },
    {
      key: 'method',
      label: 'Payment Method',
      render: (row) => <span className="text-secondary">{row.method}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'actions',
      label: 'Details',
      render: (row) => (
        <button
          type="button"
          className="icon-action-btn"
          onClick={() => setSelectedTx(row)}
          title="View transaction details"
          aria-label={`View transaction ${row.id}`}
        >
          <Eye size={15} />
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">
            Monitor billing settlements, payment methods, refunds, and export financial logs.
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={handleExportCSV}>
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      <section className="card">
        <div className="table-toolbar">
          <div className="toolbar-filters">
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setCurrentPage(1);
              }}
              placeholder="Search ID, customer, product, method..."
            />

            <FilterDropdown
              label="Payment status"
              ariaLabel="Filter by payment status"
              value={statusFilter}
              onChange={(val) => {
                setStatusFilter(val);
                setCurrentPage(1);
              }}
              options={[
                { value: 'All', label: 'All Statuses' },
                { value: 'Completed', label: 'Completed' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Failed', label: 'Failed' },
                { value: 'Refunded', label: 'Refunded' },
              ]}
            />

            <FilterDropdown
              label="Date window"
              ariaLabel="Filter by date window"
              value={dateFilter}
              onChange={(val) => {
                setDateFilter(val);
                setCurrentPage(1);
              }}
              options={[
                { value: 'all', label: 'All Dates' },
                { value: '7d', label: 'Last 7 days' },
                { value: '30d', label: 'Last 30 days' },
              ]}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            <CreditCard size={15} />
            <span>{filteredAndSorted.length} transactions</span>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={paginatedTx}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSort={handleSort}
          emptyTitle="No transactions found"
          emptyDescription="Try clearing your filters or searching with a different keyword."
          emptyAction={
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
                setDateFilter('all');
              }}
            >
              Reset Filters
            </button>
          }
        />

        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={filteredAndSorted.length}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
        />
      </section>

      <TransactionDetails transaction={selectedTx} onClose={() => setSelectedTx(null)} />
    </div>
  );
}
