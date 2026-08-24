export default function GanadoresChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="w-full h-full flex items-center justify-center text-text-secondary">Sin datos</div>
  }

  const sorted = [...data].sort((a, b) => b.roi - a.roi);
  const ganadores = sorted.slice(0, 3);
  const perdedores = sorted.slice(-3).reverse(); // Peor primero

  const formatPct = (val) => new Intl.NumberFormat('es-CL', { style: 'percent', minimumFractionDigits: 1 }).format(val);

  return (
    <div className="flex flex-col h-full gap-3 mt-2 overflow-y-auto">
      <div className="flex-1 bg-base-black rounded-lg p-3 border border-base-border flex flex-col justify-center">
        <h4 className="text-xs text-text-secondary uppercase mb-2 font-bold tracking-wider">Mejores 3 (ROI)</h4>
        {ganadores.map((item, i) => (
          <div key={i} className="flex justify-between items-center mb-1 text-sm">
            <span className="text-text-primary">{item.ticker}</span>
            <span className="text-cyan font-mono">{item.roi > 0 ? '+' : ''}{formatPct(item.roi)}</span>
          </div>
        ))}
      </div>
      <div className="flex-1 bg-base-black rounded-lg p-3 border border-base-border flex flex-col justify-center">
        <h4 className="text-xs text-text-secondary uppercase mb-2 font-bold tracking-wider">Peores 3 (ROI)</h4>
        {perdedores.map((item, i) => (
          <div key={i} className="flex justify-between items-center mb-1 text-sm">
            <span className="text-text-primary">{item.ticker}</span>
            <span className={item.roi < 0 ? 'text-magenta font-mono' : 'text-cyan font-mono'}>{formatPct(item.roi)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
