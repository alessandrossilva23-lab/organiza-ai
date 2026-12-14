// =====================================================================
// USUÁRIO: cadastro, login, logout e perfil.
// Todas as funções devolvem { ok, mensagem, dados? } e nunca lançam erro.
// =====================================================================
import { supabase } from './supabase';
import { tentar, traduzirErro } from '../utils/erros';

export function cadastrar(nome, email, senha) {
  return tentar(async () => {
    // O nome vai junto para o banco criar o perfil (trigger em supabase/schema.sql).
    const { data, error } = await supabase.auth.signUp({ email, password: senha, options: { data: { nome } } });
    if (error) return { ok: false, mensagem: traduzirErro(error) };

    // E-mail já usado (com confirmação ligada o Supabase não devolve erro).
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      return { ok: false, mensagem: 'Este e-mail já está cadastrado.' };
    }
    if (!data.session) {
      return { ok: true, mensagem: 'Conta criada! Enviamos um e-mail de confirmação. Confirme e depois entre.' };
    }
    return { ok: true, mensagem: 'Conta criada!' };
  });
}

export function entrar(email, senha) {
  return tentar(async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    return { ok: true };
  });
}

export function sair() {
  return tentar(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) return { ok: false, mensagem: traduzirErro(error) };
    return { ok: true };
  });
}

// Perfil gravado na tabela usuario ({ id_usuario, nome, email }) ou null.
export async function buscarPerfil(idUsuario) {
  try {
    const { data, error } = await supabase
      .from('usuario').select('id_usuario, nome, email').eq('id_usuario', idUsuario).maybeSingle();
    return error ? null : data;
  } catch (erro) {
    return null;
  }
}
