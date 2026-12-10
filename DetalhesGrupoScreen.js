import React, { useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import TelaBase from '../components/TelaBase';
import CartaoProgressoGrupo from '../components/CartaoProgressoGrupo';
import FaixaParticipantes from '../components/FaixaParticipantes';
import SeletorChips from '../components/SeletorChips';
import CartaoTarefa from '../components/CartaoTarefa';
import EstadoVazio from '../components/EstadoVazio';
import BotaoPrimario from '../components/BotaoPrimario';
import SobreGrupo from '../components/SobreGrupo';
import { espacamento, fonte } from '../tema';
import { FILTRO } from '../services/constantes';
import { calcularResumoGrupo, filtrarTarefas } from '../services/resumos';
import { compartilharConvite } from '../services/codigoConvite';

const OPCOES_FILTRO = [FILTRO.TODAS, FILTRO.PENDENTES, FILTRO.CONCLUIDAS];

// Tela principal de um grupo: progresso, participantes, checklist e "Sobre o grupo".
// Props: navegar(tela, params)
//        grupo: { nome_grupo, categoria, descricao, codigo_convite, data_criacao, nome_criador, participantes, tarefas }
//        ehAdministrador | aoAlternarStatus(tarefa) | aoSalvarEdicao(dados) | aoSairDoGrupo()
export default function DetalhesGrupoScreen({ navegar, grupo, ehAdministrador = false, aoAlternarStatus, aoSalvarEdicao, aoSairDoGrupo }) {
  const [filtro, setFiltro] = useState(FILTRO.TODAS.valor);

  const tarefas = grupo.tarefas || [];
  const participantes = grupo.participantes || [];
  const resumo = calcularResumoGrupo(tarefas);
  const visiveis = filtrarTarefas(tarefas, filtro);

  return (
    <TelaBase
      titulo={grupo.nome_grupo}
      aoVoltar={() => navegar('Grupos')}
      acaoDireita={{ icone: 'person-add-outline', rotulo: 'Convidar pessoas', aoPressionar: () => compartilharConvite(grupo) }}
      comAbas
    >
      <CartaoProgressoGrupo resumo={resumo} />
      <FaixaParticipantes participantes={participantes} aoVerTodos={() => navegar('Participantes')} />

      <Text style={estilos.subtitulo}>Checklist do grupo</Text>
      <SeletorChips opcoes={OPCOES_FILTRO} valor={filtro} aoMudar={setFiltro} estilo={{ marginBottom: espacamento.p }} />

      {visiveis.length === 0 ? (
        <EstadoVazio icone="checkbox-outline" titulo={tarefas.length === 0 ? 'Nenhuma tarefa por aqui' : 'Nada neste filtro'}
          texto={tarefas.length === 0 ? 'Crie a primeira tarefa e escolha quem fica responsável.' : 'Troque o filtro para ver as outras tarefas.'} />
      ) : (
        visiveis.map((t) => (
          <CartaoTarefa key={t.id_tarefa} tarefa={t}
            aoPressionar={() => navegar('FormTarefa', { id_tarefa: t.id_tarefa })}
            aoAlternarStatus={() => aoAlternarStatus && aoAlternarStatus(t)} />
        ))
      )}
      <BotaoPrimario titulo="Nova tarefa no grupo" icone="add" aoPressionar={() => navegar('FormTarefa')}
        estiloExtra={{ marginTop: espacamento.p }} />

      <SobreGrupo grupo={grupo} ehAdministrador={ehAdministrador} aoSalvarEdicao={aoSalvarEdicao} aoSairDoGrupo={aoSairDoGrupo} />
    </TelaBase>
  );
}

const estilos = StyleSheet.create({
  subtitulo: { ...fonte.titulo, fontSize: 18, marginBottom: espacamento.m },
});
