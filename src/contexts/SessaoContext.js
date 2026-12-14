// =====================================================================
// SESSÃO: quem está logado. Qualquer tela pode usar useSessao().
// A sessão fica guardada no aparelho, então o usuário continua logado
// ao fechar e abrir o app.
// =====================================================================
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import * as usuarioService from '../services/usuarioService';

const SessaoContext = createContext(null);

export function useSessao() {
  return useContext(SessaoContext);
}

export function SessaoProvider({ children }) {
  const [sessao, setSessao] = useState(null);
  const [usuario, setUsuario] = useState(null); // { id_usuario, nome, email }
  const [carregando, setCarregando] = useState(true); // verificando se já existe login salvo

  // 1) Descobre a sessão salva e acompanha logins e logouts.
  useEffect(() => {
    let ativo = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!ativo) return;
      setSessao(data.session);
      if (!data.session) setCarregando(false);
    });
    const { data: escuta } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
      setSessao(novaSessao); // só guarda: chamadas ao Supabase aqui dentro podem travar
    });
    return () => {
      ativo = false;
      escuta.subscription.unsubscribe();
    };
  }, []);

  // 2) Com sessão, busca o perfil (nome) na tabela usuario.
  const idUsuario = sessao ? sessao.user.id : null;
  useEffect(() => {
    if (!idUsuario) {
      setUsuario(null);
      return undefined;
    }
    let ativo = true;
    setCarregando(true);
    usuarioService.buscarPerfil(idUsuario).then((perfil) => {
      if (!ativo) return;
      const { user } = sessao;
      setUsuario(perfil || {
        id_usuario: idUsuario,
        nome: (user.user_metadata && user.user_metadata.nome) || (user.email || '').split('@')[0],
        email: user.email,
      });
      setCarregando(false);
    });
    return () => { ativo = false; };
  }, [idUsuario]); // eslint-disable-line react-hooks/exhaustive-deps

  const valor = {
    usuario,
    carregando,
    cadastrar: usuarioService.cadastrar,
    entrar: usuarioService.entrar,
    sair: usuarioService.sair,
  };

  return <SessaoContext.Provider value={valor}>{children}</SessaoContext.Provider>;
}
