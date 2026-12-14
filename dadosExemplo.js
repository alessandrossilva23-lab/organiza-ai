// =====================================================================
// DADOS DE EXEMPLO (TEMPORÁRIO): servem só para ver o layout na pré-visualização.
// NÃO são dados reais do app. Este arquivo some na ETAPA 4, quando o banco for ligado.
// =====================================================================
import { PAPEL, STATUS_TAREFA } from './services/constantes';
import { normalizarCodigo } from './services/codigoConvite';

const { PENDENTE, CONCLUIDA } = STATUS_TAREFA;

const NOMES = { 1: 'Alessandro Reis', 2: 'Flavio Meireles', 3: 'Marcos Paulo', 4: 'Matheus Lima', 5: 'Davison Silva', 6: 'Larissa Costa' };

export const USUARIO_EXEMPLO = { id_usuario: 1, nome: NOMES[1], email: 'alessandro@exemplo.com' };

// Data de hoje + N dias, no formato do banco (AAAA-MM-DD).
function dataRelativa(dias) {
  const hoje = new Date();
  const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

let proximoIdTarefa = 1;

// tarefas: lista de [titulo, status, dias até o vencimento, id do responsável]
function criarGrupo(id, nome_grupo, categoria, codigo_convite, idsParticipantes, tarefas) {
  return {
    id_grupo: id, nome_grupo, categoria, codigo_convite,
    descricao: 'Grupo de exemplo', data_criacao: dataRelativa(-10), nome_criador: NOMES[1],
    participantes: idsParticipantes.map((i) => ({
      id_usuario: i, nome: NOMES[i], email: `${NOMES[i].split(' ')[0].toLowerCase()}@exemplo.com`,
      papel: i === 1 ? PAPEL.ADMIN : PAPEL.MEMBRO,
    })),
    tarefas: tarefas.map(([titulo, status, dias, idResponsavel]) => ({
      id_tarefa: proximoIdTarefa++, titulo, descricao: '', status, data_vencimento: dataRelativa(dias),
      id_usuario: idResponsavel, nome_responsavel: NOMES[idResponsavel], id_grupo: id, nome_grupo,
    })),
  };
}

export function criarGruposExemplo() {
  proximoIdTarefa = 1;
  return [
    criarGrupo(1, 'Café dos Dev', 'Amigos', 'BUZ-209', [1, 2, 3, 4, 5, 6], [
      ['Jarra de café', CONCLUIDA, -2, 2], ['Bolo de Chocolate', PENDENTE, 0, 4],
      ['Suco de Goiaba', PENDENTE, -1, 3], ['Pão de Queijo', PENDENTE, 3, 1],
    ]),
    criarGrupo(2, 'TCC Mobile', 'Estudos', 'CAL-482', [1, 2, 4, 5], [
      ['Modelo conceitual', CONCLUIDA, -5, 1], ['Modelo lógico', CONCLUIDA, -3, 4], ['Protótipo no Figma', PENDENTE, 1, 5],
    ]),
    criarGrupo(3, 'Churrasco dos Dev', 'Amigos', 'CHU-715', [1, 2, 3, 4, 5, 6], [
      ['Carvão', CONCLUIDA, -4, 3], ['Carne', PENDENTE, -2, 2], ['Bebidas', PENDENTE, -1, 4], ['Pão de alho', PENDENTE, 4, 1],
    ]),
  ];
}

// Marca/desmarca uma tarefa como concluída (só na memória).
export function alternarStatusExemplo(grupos, tarefa) {
  const novoStatus = tarefa.status === CONCLUIDA ? PENDENTE : CONCLUIDA;
  return grupos.map((g) => ({
    ...g,
    tarefas: g.tarefas.map((t) => (t.id_tarefa === tarefa.id_tarefa ? { ...t, status: novoStatus } : t)),
  }));
}

// Procura um grupo pelo código de convite (mesmo retorno que o serviço real terá).
export async function buscarGrupoExemplo(grupos, codigo) {
  const achado = grupos.find((g) => g.codigo_convite === normalizarCodigo(codigo));
  if (!achado) return { ok: false, mensagem: 'Nenhum grupo usa esse código. Confira com quem criou o grupo.' };
  return { ok: true, grupo: { nome_grupo: achado.nome_grupo, total_participantes: achado.participantes.length } };
}
