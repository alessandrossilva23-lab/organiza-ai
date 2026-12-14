// =====================================================================
// DATAS: funções de calendário. Datas sempre no formato do banco: AAAA-MM-DD.
// Atenção: nestas funções o mês vai de 0 (janeiro) a 11 (dezembro).
// =====================================================================

export const NOMES_MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

export function formatarData(ano, mes, dia) {
  return `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

export function hojeTexto() {
  const h = new Date();
  return formatarData(h.getFullYear(), h.getMonth(), h.getDate());
}

// '2026-12-31' -> '31/12/2026'
export function dataParaBR(data) {
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

// Soma (ou subtrai) meses a partir de um ano/mês.
export function mudarMes(ano, mes, diferenca) {
  const d = new Date(ano, mes + diferenca, 1);
  return { ano: d.getFullYear(), mes: d.getMonth() };
}

// Lista de células do mês, semana a semana (domingo primeiro).
// null = espaço vazio; { dia, data } = dia do mês.
export function montarCelulasDoMes(ano, mes) {
  const espacosAntes = new Date(ano, mes, 1).getDay();
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  const celulas = [];
  for (let i = 0; i < espacosAntes; i++) celulas.push(null);
  for (let dia = 1; dia <= totalDias; dia++) celulas.push({ dia, data: formatarData(ano, mes, dia) });
  while (celulas.length % 7 !== 0) celulas.push(null);
  return celulas;
}
