export default function StatCard({ label, value, icon, change, changeLabel, accent = 'brand', className = '' }) {
  const accentColors = {
    brand:  { bg: 'bg-brand-900/30',   text: 'text-brand-400',   icon: 'text-brand-400'   },
    amber:  { bg: 'bg-amber-900/30',   text: 'text-amber-400',   icon: 'text-amber-400'   },
    red:    { bg: 'bg-red-900/30',     text: 'text-red-400',     icon: 'text-red-400'     },
    indigo: { bg: 'bg-indigo-900/30',  text: 'text-indigo-400',  icon: 'text-indigo-400'  },
    cyan:   { bg: 'bg-cyan-900/30',    text: 'text-cyan-400',    icon: 'text-cyan-400'    },
  }
  const c = accentColors[accent] || accentColors.brand

  const isPositive = change > 0
  const isNegative = change < 0

  return (
    <div className={`card p-5 flex flex-col gap-4 animate-slide-up hover:border-brand-800/50 transition-colors ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-display font-semibold text-muted uppercase tracking-widest mb-1">{label}</p>
          <p className="text-3xl font-display font-bold text-white leading-none">{value}</p>
        </div>
        {icon && (
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.bg}`}>
            <span className={`text-xl ${c.icon}`}>{icon}</span>
          </div>
        )}
      </div>

      {(change !== undefined || changeLabel) && (
        <div className="flex items-center gap-1.5 text-xs">
          {change !== undefined && (
            <span className={isPositive ? 'text-brand-400' : isNegative ? 'text-red-400' : 'text-gray-400'}>
              {isPositive ? '↑' : isNegative ? '↓' : '—'}
              {Math.abs(change)}%
            </span>
          )}
          {changeLabel && <span className="text-muted">{changeLabel}</span>}
        </div>
      )}
    </div>
  )
}