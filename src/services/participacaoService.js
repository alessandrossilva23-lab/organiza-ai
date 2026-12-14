// =====================================================================
// PARTICIPAÇÃO: entrar em grupo por código e sair do grupo.
// Todas as funções devolvem { ok, mensagem, dados? } e nunca lançam erro.
// =====================================================================
import { supabase } from './supabase';
import { tentar, traduzirErro } from '../utils/erros';

// Confere o código antes de entrar (tela "Entrar com código").
// Devolve { ok: true, grupo: { nome_grupo, total_participantes } } ou { ok: false, titulo?, mensagem }.
export function buscarGrupoPorCodigo(codigo) {
  return tentar(async () => {
    const { data, error } = await supabase.rpc('buscar_grupo_por_codigo', { p_codigo: codigo });
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    if (!data || data.length === 0) {
      return { ok: false, mensagem: 'Nenhum grupo usa esse código. Confira com quem criou o grupo.' };
    }
    const achado = data[0];
    if (achado.ja_participa) {
      return { ok: false, titulo: 'Você já está neste grupo', mensagem: `Você já participa de ${achado.nome_grupo}.` };
    }
    return { ok: true, grupo: { nome_grupo: achado.nome_grupo, total_participantes: Number(achado.total_participantes) } };
  });
}

export function entrarNoGrupo(codigo) {
  return tentar(async () => {
    const { data, error } = await supabase.rpc('entrar_no_grupo', { p_codigo: codigo });
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    return { ok: true, mensagem: 'Você entrou no grupo!', dados: data };
  });
}

export function sairDoGrupo(idGrupo) {
  return tentar(async () => {
    const { error } = await supabase.rpc('sair_do_grupo', { p_id_grupo: idGrupo });
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    return { ok: true, mensagem: 'Você saiu do grupo.' };
  });
}
