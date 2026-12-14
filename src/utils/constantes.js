// =====================================================================
// CONSTANTES: valores fixos usados em várias telas.
// Evita "textos soltos" espalhados pelo código (ex.: 'concluida').
// =====================================================================

// Categorias que o usuário escolhe ao criar o grupo.
export const CATEGORIAS = ['Estudos', 'Amigos', 'Família', 'Equipe'];
export const OPCOES_CATEGORIA = CATEGORIAS.map((c) => ({ valor: c, rotulo: c }));

// Valores gravados na coluna TAREFA.status.
export const STATUS_TAREFA = { PENDENTE: 'pendente', CONCLUIDA: 'concluida' };

// Valores gravados na coluna PARTICIPA.papel.
export const PAPEL = { ADMIN: 'administrador', MEMBRO: 'membro' };

// Filtros das listas de tarefas (valor = identificador interno, rotulo = texto do chip).
export const FILTRO = {
  TODAS: { valor: 'todas', rotulo: 'Todas' },
  PENDENTES: { valor: 'pendentes', rotulo: 'Pendentes' },
  CONCLUIDAS: { valor: 'concluidas', rotulo: 'Concluídas' },
};
