import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function EvolucionChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="w-full h-full flex items-center justify-center text-text-secondary">Sin datos históricos suficientes</div>
  }

  // Format date for X-axis
  const formattedData = data.map(item => ({
    ...item,
    fechaStr: new Intl.DateTimeFormat('es-CL', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(item.fecha))
  }))

  const formatCLP = (val) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val)

  return (
    <div className="w-full h-full" style={{ minHeight: '150px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formattedData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-base-border)" vertical={false} />
          <XAxis dataKey="fechaStr" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis 
            stroke="var(--color-text-secondary)" 
            fontSize={12} 
            tickFormatter={(val) => `$${Math.round(val / 1000)}k`} 
            tickLine={false} 
            axisLine={false} 
            width={50}
          />
          <Tooltip 
            formatter={(value) => [formatCLP(value), 'Valor Total']}
            labelStyle={{ color: 'var(--color-text-primary)' }}
            contentStyle={{ backgroundColor: 'var(--color-base-black)', borderColor: 'var(--color-base-border)', borderRadius: '8px' }}
          />
          <Line 
            type="monotone" 
            dataKey="valorTotalCLP" 
            stroke="var(--color-cyan)" 
            strokeWidth={3}
            dot={{ fill: 'var(--color-cyan)', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
