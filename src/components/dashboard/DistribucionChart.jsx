import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

export default function DistribucionChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="w-full h-full flex items-center justify-center text-text-secondary">Sin datos</div>
  }

  // Aggregate data
  const agrupado = data.reduce((acc, item) => {
    if (item.tipo === 'ACCION' || item.tipo === 'ETF') {
      acc[item.tipo] = (acc[item.tipo] || 0) + item.valorActualCLP
    }
    return acc
  }, {})

  const chartData = Object.keys(agrupado).map(key => ({
    name: key === 'ACCION' ? 'Acciones' : 'ETFs',
    value: agrupado[key]
  }))

  const COLORS = ['var(--color-cyan)', 'var(--color-text-primary)']

  const formatCLP = (val) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val)

  return (
    <div className="w-full h-full pb-6" style={{ minHeight: '150px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => formatCLP(value)}
            contentStyle={{ backgroundColor: 'var(--color-base-black)', borderColor: 'var(--color-base-border)', borderRadius: '8px' }}
          />
          <Legend verticalAlign="bottom" height={20} iconType="circle" wrapperStyle={{ fontSize: '12px', color: 'var(--color-text-secondary)' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
