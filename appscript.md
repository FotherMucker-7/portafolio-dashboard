function snapshotPortafolio() {
const ss = SpreadsheetApp.getActiveSpreadsheet();
const sheet = ss.getSheetByName('Portafolio'); // ajusta al nombre real de tu hoja
let historico = ss.getSheetByName('Historico');

if (!historico) {
historico = ss.insertSheet('Historico');
historico.appendRow(['Fecha', 'Ticker', 'ROI', 'ValorActualCLP', 'PesoActual']);
}

const data = sheet.getRange('A2:O16').getValues(); // rango de tus activos
const fecha = new Date();

data.forEach(row => {
const ticker = row[0];
if (!ticker) return; // salta filas de dividendos/eventos sin ticker
const roi = row[7]; // columna H
const valorActualCLP = row[13]; // columna N
const pesoActual = row[10]; // columna K
historico.appendRow([fecha, ticker, roi, valorActualCLP, pesoActual]);
});

// Snapshot del total también, útil para la línea de evolución
const totalHistorico = ss.getSheetByName('HistoricoTotal') || ss.insertSheet('HistoricoTotal');
if (totalHistorico.getLastRow() === 0) {
totalHistorico.appendRow(['Fecha', 'ValorTotalCLP', 'ROITotal']);
}
totalHistorico.appendRow([fecha, sheet.getRange('O21').getValue(), sheet.getRange('H21').getValue()]);
}
