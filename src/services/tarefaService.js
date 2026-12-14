// =====================================================================
// TAREFA: criar, editar, concluir e excluir.
// Todas as funções devolvem { ok, mensagem, dados? } e nunca lançam erro.
// O banco decide quem pode o quê (veja as regras em supabase/schema.sql).
// =====================================================================
import { supabase } from './supabase';
import { tentar, traduzirErro } from '../utils/erros';

const SEM_PERMISSAO = 'Você não tem permissão para alterar esta tarefa.';

function mensagemDeErro(erro) {
  // 23503 = o responsável escolhido não participa (mais) do grupo
  if (erro.code === '23503') return 'O responsável escolhido não participa mais do grupo.';
  return traduzirErro(erro);
}

// dados: { titulo, descricao, data_vencimento, id_usuario }
export function criarTarefa(idGrupo, dados) {
  return tentar(async () => {
    const { data, error } = await supabase
      .from('tarefa')
      .insert({
        id_grupo: idGrupo,
        titulo: dados.titulo,
        descricao: dados.descricao || null,
        data_vencimento: dados.data_vencimento || null,
        id_usuario: dados.id_usuario || null,
      })
      .select();
    if (error) return { ok: false, mensagem: mensagemDeErro(error) };
    if (!data || data.length === 0) return { ok: false, mensagem: 'Só participantes do grupo podem criar tarefas.' };
    return { ok: true, mensagem: 'Tarefa criada!', dados: data[0] };
  });
}

export function editarTarefa(idTarefa, dados) {
  return tentar(async () => {
    const { data, error } = await supabase
      .from('tarefa')
      .update({
        titulo: dados.titulo,
        descricao: dados.descricao || null,
        data_vencimento: dados.data_vencimento || null,
        id_usuario: dados.id_usuario || null,
      })
      .eq('id_tarefa', idTarefa)
      .select();
    if (error) return { ok: false, mensagem: mensagemDeErro(error) };
    if (!data || data.length === 0) return { ok: false, mensagem: SEM_PERMISSAO };
    return { ok: true, mensagem: 'Tarefa atualizada!' };
  });
}

// status: 'pendente' | 'concluida'
export function alterarStatus(idTarefa, status) {
  return tentar(async () => {
    const { data, error } = await supabase.from('tarefa').update({ status }).eq('id_tarefa', idTarefa).select();
    if (error) return { ok: false, mensagem: mensagemDeErro(error) };
    if (!data || data.length === 0) return { ok: false, mensagem: SEM_PERMISSAO };
    return { ok: true };
  });
}

export function excluirTarefa(idTarefa) {
  return tentar(async () => {
    const { data, error } = await supabase.from('tarefa').delete().eq('id_tarefa', idTarefa).select();
    if (error) return { ok: false, mensagem: mensagemDeErro(error) };
    if (!data || data.length === 0) return { ok: false, mensagem: 'Só o administrador pode excluir tarefas.' };
    return { ok: true, mensagem: 'Tarefa excluída.' };
  });
}
