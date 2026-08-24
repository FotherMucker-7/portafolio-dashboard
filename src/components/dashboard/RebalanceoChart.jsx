import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine, LabelList } from 'recharts'

export default function RebalanceoChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="w-full h-full flex items-center justify-center text-text-secondary">Sin datos</div>
  }

  // Calculamos el delta (pesoActual - pesoInicial)
  const chartData = data.map(item => ({
    ticker: item.ticker,
    delta: item.pesoActual - item.pesoInicial
  })).sort((a, b) => a.delta - b.delta) // Ordenamos de menor a mayor delta

  const formatPct = (val) => new Intl.NumberFormat('es-CL', {style: 'percent', minimumFractionDigits: 1}).format(val)

  return (
    <div className="w-full h-full pb-2 mt-2" style={{ minHeight: '150px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 15, right: 45, left: -5, bottom: 15 }}
        >
          <XAxis type="number" hide domain={['dataMin', 'dataMax']} padding={{ left: 40, right: 40 }} />
          <YAxis 
            dataKey="ticker" 
            type="category" 
            axisLine={false} 
            tickLine={false} 
            interval={0}
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} 
            width={70}
          />
          <Tooltip 
            formatter={(value) => [formatPct(value), 'Desviación']}
            contentStyle={{ backgroundColor: 'var(--color-base-black)', borderColor: 'var(--color-base-border)', borderRadius: '8px' }}
            cursor={{ fill: 'var(--color-base-surface)' }}
          />
          <ReferenceLine x={0} stroke="var(--color-base-border)" />
          <Bar dataKey="delta" barSize={12} radius={[4, 4, 4, 4]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.delta >= 0 ? 'var(--color-cyan)' : 'var(--color-magenta)'} />
            ))}
            <LabelList 
              dataKey="delta" 
              position="right" 
              formatter={(val) => (val > 0 ? '+' : '') + formatPct(val)} 
              fill="var(--color-text-secondary)" 
              fontSize={11} 
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
