// =====================================================================
// RESUMOS: cálculos feitos a partir da tabela TAREFA (progresso, prazos, situação).
// Nada disso é guardado no banco: tudo sai de status + data_vencimento.
// Para mudar a regra de "Atenção" ou "Atraso", edite situacaoTarefa().
// =====================================================================
import { STATUS_TAREFA, FILTRO, PAPEL } from './constantes';

const MS_DIA = 24 * 60 * 60 * 1000;

export const plural = (n, singular, pluralTexto) => `${n} ${n === 1 ? singular : pluralTexto}`;

// O usuário é administrador deste grupo?
export function ehAdministrador(grupo, idUsuario) {
  return (grupo.participantes || []).some((p) => p.id_usuario === idUsuario && p.papel === PAPEL.ADMIN);
}

export const estaConcluida = (tarefa) => tarefa.status === STATUS_TAREFA.CONCLUIDA;

// Aplica o filtro (todas, pendentes ou concluídas) a uma lista de tarefas.
export function filtrarTarefas(tarefas, filtro) {
  if (filtro === FILTRO.PENDENTES.valor) return tarefas.filter((t) => !estaConcluida(t));
  if (filtro === FILTRO.CONCLUIDAS.valor) return tarefas.filter(estaConcluida);
  return tarefas;
}

// Dias entre hoje e a data (AAAA-MM-DD). Negativo = já passou. null = sem data.
export function diasAte(dataTexto, hoje = new Date()) {
  if (!dataTexto) return null;
  const [a, m, d] = dataTexto.split('-').map(Number);
  const base = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  return Math.round((new Date(a, m - 1, d) - base) / MS_DIA);
}

export function descreverPrazo(dias) {
  if (dias === null) return 'Sem prazo';
  if (dias === 0) return 'Hoje';
  if (dias === 1) return 'Amanhã';
  if (dias === -1) return 'Venceu ontem';
  if (dias < -1) return `Venceu há ${-dias} dias`;
  return `Em ${dias} dias`;
}

// Situação de uma tarefa: feita, atraso, atenção (vence hoje/amanhã) ou a fazer.
export function situacaoTarefa(tarefa, hoje = new Date()) {
  if (estaConcluida(tarefa)) return { chave: 'feita', texto: 'Feito', tom: 'verde' };
  const dias = diasAte(tarefa.data_vencimento, hoje);
  if (dias !== null && dias < 0) return { chave: 'atraso', texto: 'Atraso', tom: 'vermelho' };
  if (dias !== null && dias <= 1) return { chave: 'atencao', texto: 'Atenção', tom: 'ambar' };
  return { chave: 'afazer', texto: 'A fazer', tom: 'azul' };
}

// prefixo: texto antes do prazo (padrão = primeiro nome do responsável).
export function subtituloTarefa(tarefa, prefixo, hoje = new Date()) {
  const quem = prefixo || (tarefa.nome_responsavel ? tarefa.nome_responsavel.split(' ')[0] : 'Sem responsável');
  if (estaConcluida(tarefa)) return `${quem} • Concluída`;
  return `${quem} • ${descreverPrazo(diasAte(tarefa.data_vencimento, hoje))}`;
}

export function calcularResumoGrupo(tarefas = [], hoje = new Date()) {
  let feitas = 0, atrasadas = 0, atencao = 0, proximo = null;
  tarefas.forEach((t) => {
    const s = situacaoTarefa(t, hoje);
    if (s.chave === 'feita') { feitas++; return; }
    if (s.chave === 'atraso') atrasadas++;
    if (s.chave === 'atencao') atencao++;
    const d = diasAte(t.data_vencimento, hoje);
    if (d !== null && d >= 0 && (proximo === null || d < proximo)) proximo = d;
  });
  const total = tarefas.length;

  let status;
  if (total === 0) status = { texto: 'Sem tarefas', tom: 'azul' };
  else if (feitas === total) status = { texto: 'Concluído', tom: 'verde' };
  else if (atrasadas > 0) status = { texto: `${atrasadas} em atraso`, tom: 'vermelho' };
  else if (atencao > 0) status = { texto: 'Atenção', tom: 'ambar' };
  else status = { texto: 'No prazo', tom: 'verde' };

  let textoPrazo;
  if (total === 0) textoPrazo = 'Crie a primeira tarefa';
  else if (feitas === total) textoPrazo = 'Tudo pronto';
  else if (proximo === null) textoPrazo = atrasadas > 0 ? 'Há tarefas atrasadas' : 'Sem prazos definidos';
  else if (proximo === 0) textoPrazo = 'Entrega hoje';
  else if (proximo === 1) textoPrazo = 'Entrega amanhã';
  else textoPrazo = `Entrega em ${proximo} dias`;

  return { total, feitas, atrasadas, atencao, progresso: total ? feitas / total : 0, status, textoPrazo };
}

// Resumo de um participante a partir das tarefas pelas quais ele responde.
export function calcularResumoMembro(tarefasDoMembro = [], hoje = new Date()) {
  const r = calcularResumoGrupo(tarefasDoMembro, hoje);
  if (r.atrasadas > 0) {
    return { subtitulo: `${plural(r.atrasadas, 'tarefa', 'tarefas')} em atraso`, tomSubtitulo: 'vermelho', selo: { texto: 'Atraso', tom: 'vermelho' } };
  }
  if (r.atencao > 0) {
    return { subtitulo: `${r.feitas} concluídas • ${r.atencao} em atenção`, tomSubtitulo: null, selo: { texto: 'Atenção', tom: 'ambar' } };
  }
  return { subtitulo: `${plural(r.feitas, 'tarefa concluída', 'tarefas concluídas')}`, tomSubtitulo: null, selo: { texto: 'Em dia', tom: 'verde' } };
}
