import { useMemo, useState } from 'react';
import { Eye, Pencil, Plus, Trash2, Users as UsersIcon } from 'lucide-react';
import Avatar from '../components/common/Avatar';
import Badge from '../components/common/Badge';
import DataTable from '../components/common/DataTable';
import FilterDropdown from '../components/common/FilterDropdown';
import Modal from '../components/common/Modal';
import Pagination from '../components/common/Pagination';
import SearchBar from '../components/common/SearchBar';
import UserDetailsModal from '../components/users/UserDetailsModal';
import UserForm from '../components/users/UserForm';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { formatDate } from '../utils/formatters';

const PAGE_SIZE = 6;

export default function UsersPage() {
  const { users, addUser, updateUser, deleteUser } = useAppData();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 180);
  const [statusFilter, setStatusFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');
  const [sortKey, setSortKey] = useState('registeredAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);

  const filteredAndSorted = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const filtered = users.filter((user) => {
      const matchesQuery =
        !q ||
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.role.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || user.status === statusFilter;
      const matchesRole = roleFilter === 'All' || user.role === roleFilter;
      return matchesQuery && matchesStatus && matchesRole;
    });

    return [...filtered].sort((a, b) => {
      const valA = String(a[sortKey] || '').toLowerCase();
      const valB = String(b[sortKey] || '').toLowerCase();
      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [users, debouncedSearch, statusFilter, roleFilter, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedUsers = filteredAndSorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const openAddModal = () => {
    setEditingUser(null);
    setFormModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFormModalOpen(true);
  };

  const handleSaveUser = (formValues) => {
    if (editingUser) {
      updateUser(editingUser.id, formValues);
      addToast({
        title: 'User updated',
        message: `${formValues.name} has been updated.`,
        type: 'success',
      });
    } else {
      addUser(formValues);
      addToast({
        title: 'User added',
        message: `${formValues.name} has been added to your directory.`,
        type: 'success',
      });
      setCurrentPage(1);
    }
    setFormModalOpen(false);
    setEditingUser(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingUser) return;
    deleteUser(deletingUser.id);
    addToast({
      title: 'User deleted',
      message: `${deletingUser.name} was removed from the directory.`,
      type: 'info',
    });
    setDeletingUser(null);
  };

  const columns = [
    {
      key: 'name',
      label: 'User',
      sortable: true,
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <Avatar name={row.name} size={34} />
          <div>
            <div style={{ fontWeight: 600 }}>{row.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>ID: {row.id}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (row) => <span className="text-secondary">{row.email}</span>,
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (row) => <Badge showDot={false}>{row.role}</Badge>,
    },
    {
      key: 'registeredAt',
      label: 'Registration Date',
      sortable: true,
      render: (row) => <span className="text-secondary">{formatDate(row.registeredAt)}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => setViewingUser(row)}
            title="View user details"
            aria-label={`View ${row.name}`}
          >
            <Eye size={15} />
          </button>
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => openEditModal(row)}
            title="Edit user"
            aria-label={`Edit ${row.name}`}
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="icon-action-btn danger"
            onClick={() => setDeletingUser(row)}
            title="Delete user"
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">
            Manage workspace members, roles, and access status ({users.length} total demo users).
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={openAddModal}>
            <Plus size={16} />
            Add User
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
              placeholder="Search by name, email, or role..."
            />

            <FilterDropdown
              label="Status"
              ariaLabel="Filter by user status"
              value={statusFilter}
              onChange={(val) => {
                setStatusFilter(val);
                setCurrentPage(1);
              }}
              options={[
                { value: 'All', label: 'All Statuses' },
                { value: 'Active', label: 'Active' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
            />

            <FilterDropdown
              label="Role"
              ariaLabel="Filter by user role"
              value={roleFilter}
              onChange={(val) => {
                setRoleFilter(val);
                setCurrentPage(1);
              }}
              options={[
                { value: 'All', label: 'All Roles' },
                { value: 'Admin', label: 'Admin' },
                { value: 'Analyst', label: 'Analyst' },
                { value: 'Editor', label: 'Editor' },
                { value: 'Viewer', label: 'Viewer' },
              ]}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            <UsersIcon size={15} />
            <span>{filteredAndSorted.length} matching</span>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={paginatedUsers}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSort={handleSort}
          emptyTitle="No users match your filters"
          emptyDescription="Reset your search or filters, or add a new workspace member."
          emptyAction={
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
                setRoleFilter('All');
              }}
            >
              Clear Filters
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

      {/* Add / Edit Modal */}
      <Modal
        isOpen={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingUser(null);
        }}
        title={editingUser ? `Edit User — ${editingUser.name}` : 'Add New User'}
      >
        <UserForm
          initialData={editingUser}
          onSubmit={handleSaveUser}
          onCancel={() => {
            setFormModalOpen(false);
            setEditingUser(null);
          }}
        />
      </Modal>

      {/* View User Details Modal */}
      <UserDetailsModal
        user={viewingUser}
        onClose={() => setViewingUser(null)}
        onEdit={openEditModal}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deletingUser)}
        onClose={() => setDeletingUser(null)}
        title="Confirm User Deletion"
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setDeletingUser(null)}
            >
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={handleConfirmDelete}>
              Delete User
            </button>
          </>
        }
      >
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
          Are you sure you want to delete <strong style={{ color: 'var(--text-main)' }}>{deletingUser?.name}</strong> (
          {deletingUser?.email})? This removes them from the local demo workspace.
        </p>
      </Modal>
    </div>
  );
}
