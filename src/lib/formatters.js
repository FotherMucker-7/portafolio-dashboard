export function parsePortafolioRow(row) {
  const [
    ticker, tipo, numAcciones, precioCompra, valorInicialInversion,
    precioActual, valorActualInversion, roi, gananciaPerdida, gananciaPerdidaCLP,
    pesoActual, pesoInicial, , valorInicialCLP, valorActualCLP,
  ] = row

  return {
    ticker,
    tipo,
    numAcciones: Number(numAcciones) || 0,
    precioCompra: Number(precioCompra) || 0,
    valorInicialInversion: Number(valorInicialInversion) || 0,
    precioActual: Number(precioActual) || 0,
    valorActualInversion: Number(valorActualInversion) || 0,
    roi: Number(roi) || 0,
    gananciaPerdida: Number(gananciaPerdida) || 0,
    gananciaPerdidaCLP: Number(gananciaPerdidaCLP) || 0,
    pesoActual: Number(pesoActual) || 0,
    pesoInicial: Number(pesoInicial) || 0,
    valorInicialCLP: Number(valorInicialCLP) || 0,
    valorActualCLP: Number(valorActualCLP) || 0,
  }
}

function parseSheetsDate(val) {
  if (!val) return new Date(); // Fallback seguro
  
  if (typeof val === 'number') {
    // 25569 = Días entre el 30/12/1899 y el 01/01/1970
    return new Date(Math.round((val - 25569) * 86400 * 1000))
  }
  
  const parsed = new Date(val);
  return isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function parseHistoricoRow(row) {
  const [fecha, ticker, roi, valorActualCLP, pesoActual] = row
  return {
    fecha: parseSheetsDate(fecha),
    ticker,
    roi: Number(roi) || 0,
    valorActualCLP: Number(valorActualCLP) || 0,
    pesoActual: Number(pesoActual) || 0,
  }
}

export function parseHistoricoTotalRow(row) {
  const [fecha, valorTotalCLP, roiTotal] = row
  return {
    fecha: parseSheetsDate(fecha),
    valorTotalCLP: Number(valorTotalCLP) || 0,
    roiTotal: Number(roiTotal) || 0,
  }
}