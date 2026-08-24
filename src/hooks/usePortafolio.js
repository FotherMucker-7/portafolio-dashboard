import { useEffect, useState } from 'react'
import { fetchPortafolioActual, fetchHistorico, fetchHistoricoTotal } from '../lib/sheetsApi'
import { parsePortafolioRow, parseHistoricoRow, parseHistoricoTotalRow } from '../lib/formatters'

export function usePortafolio() {
  const [portafolio, setPortafolio] = useState([])
  const [historico, setHistorico] = useState([])
  const [historicoTotal, setHistoricoTotal] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        const [rawPortafolio, rawHistorico, rawHistoricoTotal] = await Promise.all([
          fetchPortafolioActual(),
          fetchHistorico(),
          fetchHistoricoTotal(),
        ])

        setPortafolio(
          rawPortafolio
            .filter(row => row[0] && (row[1] === 'ACCION' || row[1] === 'ETF'))
            .map(parsePortafolioRow)
        )
        setHistorico(rawHistorico.map(parseHistoricoRow))
        setHistoricoTotal(rawHistoricoTotal.map(parseHistoricoTotalRow))
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return { portafolio, historico, historicoTotal, loading, error }
}