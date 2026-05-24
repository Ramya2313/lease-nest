import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { formatCurrency } from '../../utils/formatCurrency'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface-card border border-surface-border rounded-xl px-4 py-3 shadow-xl text-sm">
      <p className="font-display font-semibold text-white mb-1">{label}</p>
      <p className="text-brand-400 font-semibold">{formatCurrency(payload[0]?.value)}</p>
    </div>
  )
}

export default function RevenueChart({ data = [], title = 'Revenue Overview' }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-semibold text-white">{title}</h3>
        <span className="text-xs text-muted">Monthly</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#349470" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#349470" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#243328" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#6b8f75', fontSize: 11, fontFamily: 'DM Sans' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#6b8f75', fontSize: 11, fontFamily: 'DM Sans' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => formatCurrency(v, true)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="amount"
            stroke="#349470"
            strokeWidth={2}
            fill="url(#revenueGrad)"
            dot={{ fill: '#349470', r: 3 }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}