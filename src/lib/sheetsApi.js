const API_KEY = import.meta.env.VITE_SHEETS_API_KEY
const SPREADSHEET_ID = import.meta.env.VITE_SPREADSHEET_ID
const BASE_URL = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values`

async function fetchRange(range) {
  const url = `${BASE_URL}/${encodeURIComponent(range)}?key=${API_KEY}&valueRenderOption=UNFORMATTED_VALUE`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Error al leer ${range}: ${res.status}`)
  }
  const data = await res.json()
  return data.values || []
}

export async function fetchPortafolioActual() {
  return fetchRange("'Portafolio 1'!A2:O16")
}

export async function fetchHistorico() {
  return fetchRange('Historico!A2:E')
}

export async function fetchHistoricoTotal() {
  return fetchRange('HistoricoTotal!A2:C')
}