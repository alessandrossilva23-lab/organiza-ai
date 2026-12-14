// =====================================================================
// DADOS: os grupos do usuário (com participantes e tarefas) e as ações
// que mudam esses dados. As telas usam useDados() e nunca falam direto
// com o banco.
// Depois de cada ação o app recarrega os grupos, assim a tela sempre
// mostra o que está no banco (inclusive mudanças de outras pessoas).
// =====================================================================
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { useSessao } from './SessaoContext';
import * as grupoService from '../services/grupoService';
import * as participacaoService from '../services/participacaoService';
import * as tarefaService from '../services/tarefaService';
import { STATUS_TAREFA } from '../utils/constantes';
import { estaConcluida } from '../utils/resumos';
import { montarAvisos } from '../utils/avisos';

const DadosContext = createContext(null);

export function useDados() {
  return useContext(DadosContext);
}

export function DadosProvider({ children }) {
  const { usuario } = useSessao();
  const idUsuario = usuario ? usuario.id_usuario : null;

  const [grupos, setGrupos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    if (!idUsuario) return;
    const resultado = await grupoService.listarMeusGrupos();
    if (resultado.ok) {
      setGrupos(resultado.dados);
      setErro(null);
    } else {
      setErro(resultado.mensagem);
    }
  }, [idUsuario]);

  // Carrega ao entrar na conta e limpa tudo ao sair.
  useEffect(() => {
    setGrupos([]);
    setErro(null);
    if (!idUsuario) return;
    setCarregando(true);
    recarregar().finally(() => setCarregando(false));
  }, [idUsuario, recarregar]);

  // Recarrega quando o app volta para a tela (os dados são compartilhados e podem ter mudado).
  useEffect(() => {
    const escuta = AppState.addEventListener('change', (estado) => {
      if (estado === 'active') recarregar();
    });
    return () => escuta.remove();
  }, [recarregar]);

  // Executa uma ação e, se deu certo, atualiza os grupos.
  async function agir(acao) {
    const resultado = await acao();
    if (resultado.ok) await recarregar();
    return resultado;
  }

  // Marca/desmarca a tarefa na hora (otimista) e confirma no banco.
  async function alternarStatus(tarefa) {
    const novoStatus = estaConcluida(tarefa) ? STATUS_TAREFA.PENDENTE : STATUS_TAREFA.CONCLUIDA;
    setGrupos((atuais) => atuais.map((g) => ({
      ...g,
      tarefas: g.tarefas.map((t) => (t.id_tarefa === tarefa.id_tarefa ? { ...t, status: novoStatus } : t)),
    })));
    const resultado = await tarefaService.alterarStatus(tarefa.id_tarefa, novoStatus);
    if (!resultado.ok) await recarregar(); // desfaz a marcação se o banco recusou
    return resultado;
  }

  const minhasTarefas = grupos.flatMap((g) => g.tarefas).filter((t) => t.id_usuario === idUsuario);

  const valor = {
    grupos,
    minhasTarefas,
    avisos: montarAvisos(grupos, idUsuario),
    carregando,
    erro,
    recarregar,

    criarGrupo: (dados) => agir(() => grupoService.criarGrupo(dados)),
    editarGrupo: (idGrupo, dados) => agir(() => grupoService.editarGrupo(idGrupo, dados)),
    buscarGrupoPorCodigo: participacaoService.buscarGrupoPorCodigo,
    entrarNoGrupo: (codigo) => agir(() => participacaoService.entrarNoGrupo(codigo)),
    sairDoGrupo: (idGrupo) => agir(() => participacaoService.sairDoGrupo(idGrupo)),

    criarTarefa: (idGrupo, dados) => agir(() => tarefaService.criarTarefa(idGrupo, dados)),
    editarTarefa: (idTarefa, dados) => agir(() => tarefaService.editarTarefa(idTarefa, dados)),
    alternarStatus,
    excluirTarefa: (idTarefa) => agir(() => tarefaService.excluirTarefa(idTarefa)),
  };

  return <DadosContext.Provider value={valor}>{children}</DadosContext.Provider>;
}
