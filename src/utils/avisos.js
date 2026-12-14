// =====================================================================
// AVISOS (tela Notificações): calculados a partir dos dados que já existem.
// Nada é guardado em tabela própria:
//   - prazos e atrasos  -> TAREFA.status + TAREFA.data_vencimento
//   - tarefa nova       -> TAREFA.data_criacao
//   - membro novo       -> PARTICIPA.data_entrada
// Cada aviso: { chave, ordem, icone, tom, titulo, texto, id_grupo }
// =====================================================================
import { diasAte, situacaoTarefa } from './resumos';

const DIAS_RECENTES = 7; // "novo" = últimos 7 dias

// Quantos dias se passaram desde a data (0 = hoje). null se não houver data.
function idadeEmDias(data, hoje) {
  const dias = diasAte(data, hoje);
  return dias === null ? null : -dias;
}

const recente = (idade) => idade !== null && idade >= 0 && idade <= DIAS_RECENTES;

// grupos: grupos do usuário (cada um com participantes e tarefas) | idUsuario: quem está logado
export function montarAvisos(grupos = [], idUsuario, hoje = new Date()) {
  const avisos = [];

  grupos.forEach((g) => {
    // Avisos das tarefas em que o usuário é responsável (um por tarefa, o mais urgente).
    (g.tarefas || []).filter((t) => t.id_usuario === idUsuario).forEach((t) => {
      const situacao = situacaoTarefa(t, hoje);
      const base = { chave: `tarefa-${t.id_tarefa}`, id_grupo: g.id_grupo, texto: `${t.titulo} • ${g.nome_grupo}` };

      if (situacao.chave === 'atraso') {
        avisos.push({ ...base, ordem: 1, icone: 'alert-circle', tom: 'vermelho', titulo: 'Tarefa atrasada' });
      } else if (situacao.chave === 'atencao') {
        const titulo = diasAte(t.data_vencimento, hoje) === 0 ? 'Vence hoje' : 'Vence amanhã';
        avisos.push({ ...base, ordem: 2, icone: 'time', tom: 'ambar', titulo });
      } else if (situacao.chave === 'afazer' && recente(idadeEmDias(t.data_criacao, hoje))) {
        avisos.push({ ...base, ordem: 3, icone: 'checkbox', tom: 'azul', titulo: 'Nova tarefa para você' });
      }
    });

    // Pessoas que entraram há pouco no grupo.
    (g.participantes || []).filter((p) => p.id_usuario !== idUsuario).forEach((p) => {
      const idade = idadeEmDias(p.data_entrada, hoje);
      if (recente(idade)) {
        avisos.push({
          chave: `membro-${g.id_grupo}-${p.id_usuario}`, ordem: 4 + idade / 100, id_grupo: g.id_grupo,
          icone: 'person-add', tom: 'verde', titulo: 'Novo membro', texto: `${p.nome} entrou em ${g.nome_grupo}`,
        });
      }
    });
  });

  return avisos.sort((a, b) => a.ordem - b.ordem);
}
