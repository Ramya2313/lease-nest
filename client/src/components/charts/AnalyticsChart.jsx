import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface-card border border-surface-border rounded-xl px-4 py-3 shadow-xl text-sm">
      <p className="font-display font-semibold text-white mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-400">{p.name}:</span>
          <span className="text-white font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export function AnalyticsBarChart({ data = [], bars = [], title }) {
  return (
    <div className="card p-5">
      {title && <h3 className="font-display font-semibold text-white mb-5">{title}</h3>}
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} barGap={4} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#243328" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#6b8f75', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b8f75', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(52,148,112,0.06)' }} />
          <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'DM Sans', color: '#6b8f75' }} />
          {bars.map((b, i) => (
            <Bar key={b.key} dataKey={b.key} name={b.label} fill={b.color || ['#349470','#22785a','#1b6049'][i % 3]}
                 radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function AnalyticsLineChart({ data = [], lines = [], title }) {
  return (
    <div className="card p-5">
      {title && <h3 className="font-display font-semibold text-white mb-5">{title}</h3>}
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#243328" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#6b8f75', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b8f75', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'DM Sans', color: '#6b8f75' }} />
          {lines.map((l, i) => (
            <Line key={l.key} type="monotone" dataKey={l.key} name={l.label}
                  stroke={l.color || ['#349470','#22785a'][i % 2]}
                  strokeWidth={2} dot={{ fill: l.color || '#349470', r: 3 }}
                  activeDot={{ r: 5 }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

// Default export for backward compat
export default AnalyticsBarChart