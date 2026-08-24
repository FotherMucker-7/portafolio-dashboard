import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts'

export default function TopHoldingsChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="w-full h-full flex items-center justify-center text-text-secondary">Sin datos</div>
  }

  // Sort and take top 5
  const topHoldings = [...data]
    .sort((a, b) => b.valorActualCLP - a.valorActualCLP)
    .slice(0, 5)

  const formatCLP = (val) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val)

  return (
    <div className="w-full h-full pb-2" style={{ minHeight: '150px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={topHoldings}
          layout="vertical"
          margin={{ top: 5, right: 30, left: -10, bottom: 5 }}
        >
          <XAxis type="number" hide />
          <YAxis 
            dataKey="ticker" 
            type="category" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} 
            width={70}
          />
          <Tooltip 
            formatter={(value) => [formatCLP(value), 'Valor']}
            contentStyle={{ backgroundColor: 'var(--color-base-black)', borderColor: 'var(--color-base-border)', borderRadius: '8px' }}
            cursor={{ fill: 'var(--color-base-surface)' }}
          />
          <Bar dataKey="valorActualCLP" radius={[0, 4, 4, 0]} barSize={20}>
            {topHoldings.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--color-cyan)' : 'var(--color-text-primary)'} />
            ))}
            <LabelList 
              dataKey="pesoActual" 
              position="right" 
              formatter={(val) => new Intl.NumberFormat('es-CL', {style: 'percent', minimumFractionDigits: 1}).format(val)} 
              fill="var(--color-text-secondary)" 
              fontSize={12} 
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
