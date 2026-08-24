export default function KpiCard({ label, value, trend }) {
  const trendColor = trend === 'up' ? 'text-cyan' : trend === 'down' ? 'text-magenta' : 'text-text-secondary'

  return (
    <div className="bg-base-surface border border-base-border rounded-xl p-4">
      <p className="text-text-secondary text-sm mb-1">{label}</p>
      <p className={`text-2xl font-display font-medium ${trendColor}`}>{value}</p>
    </div>
  )
}