import { PageLoader } from './Loader'

/**
 * columns: [{ key, label, render?, className?, headerClass? }]
 */
export default function Table({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'No records found',
  rowKey = '_id',
  onRowClick,
  className = '',
}) {
  return (
    <div className={`w-full overflow-x-auto rounded-2xl border border-surface-border ${className}`}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-border bg-surface/50">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-left text-xs font-display font-semibold
                            text-muted uppercase tracking-widest whitespace-nowrap
                            ${col.headerClass || ''}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="py-16">
                <PageLoader />
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                <div className="flex flex-col items-center justify-center py-16 text-muted gap-2">
                  <span className="text-3xl opacity-30">📭</span>
                  <p className="text-sm">{emptyMessage}</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={row[rowKey] || idx}
                onClick={() => onRowClick?.(row)}
                className={`border-b border-surface-border/50 transition-colors
                            ${onRowClick ? 'cursor-pointer hover:bg-surface-card' : ''}
                            ${idx % 2 === 0 ? '' : 'bg-surface/20'}`}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 py-3.5 text-gray-300 whitespace-nowrap ${col.className || ''}`}
                  >
                    {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}