// =====================================================================
// GRUPO: listar (já com participantes e tarefas), criar e editar.
// Todas as funções devolvem { ok, mensagem, dados? } e nunca lançam erro.
// =====================================================================
import { supabase } from './supabase';
import { tentar, traduzirErro } from '../utils/erros';
import { PAPEL } from '../utils/constantes';

// Uma consulta só traz o grupo, quem criou, os participantes e as tarefas.
const CONSULTA_GRUPO =
  '*, criador:usuario!id_criador(nome), participantes:participa(id_usuario, papel, data_entrada, usuario(nome, email)), tarefas:tarefa(*, responsavel:usuario(nome))';

// Converte a linha do banco para o formato que as telas usam.
export function montarGrupo(linha) {
  const participantes = (linha.participantes || [])
    .map((p) => ({
      id_usuario: p.id_usuario,
      nome: p.usuario ? p.usuario.nome : '',
      email: p.usuario ? p.usuario.email : '',
      papel: p.papel,
      data_entrada: p.data_entrada,
    }))
    // administradores primeiro, depois por ordem de entrada
    .sort((a, b) => (a.papel === b.papel ? a.data_entrada.localeCompare(b.data_entrada) : a.papel === PAPEL.ADMIN ? -1 : 1));

  const tarefas = (linha.tarefas || [])
    .map((t) => ({
      id_tarefa: t.id_tarefa,
      titulo: t.titulo,
      descricao: t.descricao,
      status: t.status,
      data_vencimento: t.data_vencimento,
      data_criacao: t.data_criacao,
      id_usuario: t.id_usuario,
      nome_responsavel: t.responsavel ? t.responsavel.nome : null,
      id_grupo: linha.id_grupo,
      nome_grupo: linha.nome_grupo,
    }))
    .sort((a, b) => a.id_tarefa - b.id_tarefa);

  return {
    id_grupo: linha.id_grupo,
    nome_grupo: linha.nome_grupo,
    categoria: linha.categoria,
    descricao: linha.descricao,
    codigo_convite: linha.codigo_convite,
    data_criacao: linha.data_criacao,
    nome_criador: linha.criador ? linha.criador.nome : null,
    participantes,
    tarefas,
  };
}

// Os grupos em que o usuário logado participa (as regras do banco já filtram).
export function listarMeusGrupos() {
  return tentar(async () => {
    const { data, error } = await supabase.from('grupo').select(CONSULTA_GRUPO).order('id_grupo', { ascending: false });
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    return { ok: true, dados: data.map(montarGrupo) };
  });
}

// dados: { nome_grupo, categoria, descricao, codigo_convite }
export function criarGrupo(dados) {
  return tentar(async () => {
    const { data, error } = await supabase.rpc('criar_grupo', {
      p_nome_grupo: dados.nome_grupo,
      p_categoria: dados.categoria,
      p_descricao: dados.descricao,
      p_codigo: dados.codigo_convite,
    });
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    return { ok: true, mensagem: 'Grupo criado!', dados: data };
  });
}

// dados: { nome_grupo, categoria, descricao } (só administrador consegue)
export function editarGrupo(idGrupo, dados) {
  return tentar(async () => {
    const { data, error } = await supabase
      .from('grupo')
      .update({ nome_grupo: dados.nome_grupo, categoria: dados.categoria, descricao: dados.descricao || null })
      .eq('id_grupo', idGrupo)
      .select();
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    if (!data || data.length === 0) return { ok: false, mensagem: 'Só o administrador pode editar o grupo.' };
    return { ok: true, mensagem: 'Grupo atualizado!' };
  });
}
