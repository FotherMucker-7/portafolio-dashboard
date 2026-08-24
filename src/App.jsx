import KpiCard from './components/dashboard/KpiCard'
import EvolucionChart from './components/dashboard/EvolucionChart'
import DistribucionChart from './components/dashboard/DistribucionChart'
import TopHoldingsChart from './components/dashboard/TopHoldingsChart'
import GanadoresChart from './components/dashboard/GanadoresChart'
import RebalanceoChart from './components/dashboard/RebalanceoChart'
import { usePortafolio } from './hooks/usePortafolio'

function App() {
  const { portafolio, historicoTotal, loading, error } = usePortafolio()

  if (loading) {
    return <div className="min-h-screen bg-base-black text-text-primary flex items-center justify-center">Cargando portafolio...</div>
  }

  if (error) {
    return <div className="min-h-screen bg-base-black text-magenta flex items-center justify-center">Error: {error}</div>
  }

  // KPIs Zona 1
  const totalActual = portafolio.reduce((acc, item) => acc + item.valorActualCLP, 0)
  const totalInicial = portafolio.reduce((acc, item) => acc + item.valorInicialCLP, 0)
  const ganancia = totalActual - totalInicial
  const roiTotal = totalInicial > 0 ? ganancia / totalInicial : 0

  const totalActualUSD = portafolio.reduce((acc, item) => acc + item.valorActualInversion, 0)
  const tc = totalActualUSD > 0 ? totalActual / totalActualUSD : 0

  // KPIs Zona 6
  const portafolioOrdenado = [...portafolio].sort((a, b) => b.roi - a.roi)
  const mayorGanadorStr = portafolioOrdenado.length > 0 ? portafolioOrdenado[0].ticker : '—'
  const mayorPerdedorStr = portafolioOrdenado.length > 0 ? portafolioOrdenado[portafolioOrdenado.length - 1].ticker : '—'
  
  const top3Concentracion = [...portafolio]
    .sort((a, b) => b.pesoActual - a.pesoActual)
    .slice(0, 3)
    .reduce((acc, item) => acc + item.pesoActual, 0)
    
  const diversificacion = portafolio.length > 0 ? `${portafolio.length} activos` : '—'

  const formatCLP = (val) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(val)
  const formatPct = (val) => new Intl.NumberFormat('es-CL', { style: 'percent', minimumFractionDigits: 2 }).format(val)

  return (
    <div className="min-h-screen bg-base-black text-text-primary font-sans p-6">
      <header className="flex justify-between items-baseline mb-6">
        <h1 className="font-display text-xl">Mi portafolio</h1>
        <span className="text-text-secondary text-xs">Actualizado hoy</span>
      </header>

      {/* Zona 1: KPIs */}
      <section className="grid grid-cols-4 gap-3 mb-4">
        <KpiCard label="Valor total" value={formatCLP(totalActual)} />
        <KpiCard label="ROI total" value={formatPct(roiTotal)} trend={roiTotal >= 0 ? 'up' : 'down'} />
        <KpiCard label="Ganancia CLP" value={formatCLP(ganancia)} trend={ganancia >= 0 ? 'up' : 'down'} />
        <KpiCard label="Dólar" value={formatCLP(tc)} />
      </section>

      {/* Zona 2: Evolución */}
      <section className="bg-base-surface border border-base-border rounded-xl p-4 mb-4 h-64 flex flex-col">
        <p className="text-text-secondary text-sm mb-2">Evolución del patrimonio</p>
        <EvolucionChart data={historicoTotal} />
      </section>

      {/* Zona 3: Distribución */}
      <section className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-base-surface border border-base-border rounded-xl p-4 h-64 flex flex-col">
          <p className="text-text-secondary text-sm mb-2">Acciones vs ETF</p>
          <DistribucionChart data={portafolio} />
        </div>
        <div className="bg-base-surface border border-base-border rounded-xl p-4 h-64 flex flex-col">
          <p className="text-text-secondary text-sm mb-2">Top holdings</p>
          <TopHoldingsChart data={portafolio} />
        </div>
      </section>

      {/* Zona 4 y 5: Rendimiento y Rebalanceo */}
      <section className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-base-surface border border-base-border rounded-xl p-4 h-96 flex flex-col">
          <p className="text-text-secondary text-sm mb-1">Rendimiento</p>
          <GanadoresChart data={portafolio} />
        </div>
        <div className="bg-base-surface border border-base-border rounded-xl p-4 h-96 flex flex-col">
          <p className="text-text-secondary text-sm mb-1">Rebalanceo (Desviación)</p>
          <RebalanceoChart data={portafolio} />
        </div>
      </section>

      {/* Zona 6: Indicadores */}
      <section className="grid grid-cols-4 gap-3">
        <KpiCard label="Mayor ganador" value={mayorGanadorStr} trend="up" />
        <KpiCard label="Mayor perdedor" value={mayorPerdedorStr} trend="down" />
        <KpiCard label="Concentración top 3" value={formatPct(top3Concentracion)} />
        <KpiCard label="Diversificación" value={diversificacion} />
      </section>
    </div>
  )
}

export default App