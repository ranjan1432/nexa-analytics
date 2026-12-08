import { ArrowDown, ArrowUp, ArrowUpDown, Inbox } from 'lucide-react';

export default function DataTable({
  columns = [],
  data = [],
  sortKey,
  sortDirection,
  onSort,
  loading = false,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search or filter criteria.',
  emptyAction,
  keyField = 'id',
}) {
  if (loading) {
    return (
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="skeleton" style={{ height: 42, width: '100%' }} />
        ))}
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <Inbox size={22} />
        </div>
        <div className="empty-state-title">{emptyTitle}</div>
        <div className="empty-state-desc">{emptyDescription}</div>
        {emptyAction}
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              return (
                <th
                  key={col.key}
                  className={col.sortable ? 'sortable' : ''}
                  onClick={() => col.sortable && onSort && onSort(col.key)}
                  style={col.headerStyle}
                >
                  <span className="th-content">
                    {col.label}
                    {col.sortable && (
                      <span style={{ opacity: isSorted ? 1 : 0.45 }}>
                        {isSorted ? (
                          sortDirection === 'asc' ? (
                            <ArrowUp size={13} />
                          ) : (
                            <ArrowDown size={13} />
                          )
                        ) : (
                          <ArrowUpDown size={13} />
                        )}
                      </span>
                    )}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row[keyField]}>
              {columns.map((col) => (
                <td key={col.key} style={col.cellStyle}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
