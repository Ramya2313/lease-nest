const STATUS_STYLES = {
  // Rental / Lease
  pending:    'bg-amber-900/30  text-amber-400  border border-amber-800/40',
  approved:   'bg-brand-900/30  text-brand-400  border border-brand-800/40',
  active:     'bg-brand-900/30  text-brand-400  border border-brand-800/40',
  rejected:   'bg-red-900/30    text-red-400    border border-red-800/40',
  cancelled:  'bg-gray-800/50   text-gray-400   border border-gray-700/40',
  terminated: 'bg-red-900/30    text-red-400    border border-red-800/40',
  expired:    'bg-gray-800/50   text-gray-500   border border-gray-700/40',
  // Payments
  paid:       'bg-brand-900/30  text-brand-400  border border-brand-800/40',
  unpaid:     'bg-red-900/30    text-red-400    border border-red-800/40',
  overdue:    'bg-orange-900/30 text-orange-400 border border-orange-800/40',
  partial:    'bg-blue-900/30   text-blue-400   border border-blue-800/40',
  // Properties
  available:  'bg-brand-900/30  text-brand-400  border border-brand-800/40',
  occupied:   'bg-indigo-900/30 text-indigo-400 border border-indigo-800/40',
  maintenance:'bg-amber-900/30  text-amber-400  border border-amber-800/40',
  // Users
  admin:      'bg-purple-900/30 text-purple-400 border border-purple-800/40',
  owner:      'bg-cyan-900/30   text-cyan-400   border border-cyan-800/40',
  tenant:     'bg-blue-900/30   text-blue-400   border border-blue-800/40',
  // Generic
  success:    'bg-brand-900/30  text-brand-400  border border-brand-800/40',
  error:      'bg-red-900/30    text-red-400    border border-red-800/40',
  warning:    'bg-amber-900/30  text-amber-400  border border-amber-800/40',
  info:       'bg-blue-900/30   text-blue-400   border border-blue-800/40',
}

const DOTS = {
  pending:    'bg-amber-400',
  approved:   'bg-brand-400',
  active:     'bg-brand-400',
  paid:       'bg-brand-400',
  available:  'bg-brand-400',
  success:    'bg-brand-400',
  rejected:   'bg-red-400',
  cancelled:  'bg-gray-400',
  terminated: 'bg-red-400',
  unpaid:     'bg-red-400',
  overdue:    'bg-orange-400',
}

export default function StatusBadge({ status, label, dot = false, className = '' }) {
  const key = (status || '').toLowerCase()
  const style = STATUS_STYLES[key] || 'bg-gray-800 text-gray-400 border border-gray-700'
  const dotColor = DOTS[key] || 'bg-gray-400'
  const text = label || (status ? status.charAt(0).toUpperCase() + status.slice(1) : '—')

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-display font-semibold ${style} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />}
      {text}
    </span>
  )
}