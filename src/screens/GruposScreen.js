import React, { useState } from 'react';
import { View } from 'react-native';
import TelaBase from '../components/TelaBase';
import CampoBusca from '../components/CampoBusca';
import AtalhosGrupo from '../components/AtalhosGrupo';
import TituloSecao from '../components/TituloSecao';
import Selo from '../components/Selo';
import GroupCard from '../components/GroupCard';
import EstadoVazio from '../components/EstadoVazio';
import { espacamento } from '../styles/theme';
import { calcularResumoGrupo } from '../utils/resumos';

// Bloco da lista: título + contador + cartões. Não aparece se não houver grupos.
function SecaoGrupos({ titulo, contador, grupos, aoAbrir }) {
  if (grupos.length === 0) return null;
  return (
    <View>
      <TituloSecao titulo={titulo} direita={<Selo texto={contador} tom="azul" />} />
      {grupos.map((g) => <GroupCard key={g.id_grupo} grupo={g} aoPressionar={() => aoAbrir(g)} />)}
    </View>
  );
}

// Props: navegar(tela, params) | grupos: grupos do usuário (cada um com participantes e tarefas)
export default function GruposScreen({ navegar, grupos = [], aoAtualizar }) {
  const [busca, setBusca] = useState('');

  const termo = busca.trim().toLowerCase();
  const filtrados = grupos.filter((g) =>
    !termo || g.nome_grupo.toLowerCase().includes(termo) || (g.categoria || '').toLowerCase().includes(termo));
  const concluido = (g) => calcularResumoGrupo(g.tarefas).status.texto === 'Concluído';
  const emAndamento = filtrados.filter((g) => !concluido(g));
  const concluidos = filtrados.filter(concluido);

  const abrirGrupo = (g) => navegar('DetalhesGrupo', { id_grupo: g.id_grupo });

  return (
    <TelaBase aoAtualizar={aoAtualizar} titulo="Meus grupos" logo comAbas>
      <CampoBusca valor={busca} aoMudar={setBusca} placeholder="Buscar grupo ou categoria..." />
      <AtalhosGrupo navegar={navegar} estilo={{ marginBottom: espacamento.m }} />

      {grupos.length === 0 ? (
        <EstadoVazio icone="people-outline" titulo="Você ainda não está em nenhum grupo"
          texto="Crie um grupo novo ou entre em um com código de convite." />
      ) : filtrados.length === 0 ? (
        <EstadoVazio icone="search-outline" titulo="Nenhum grupo encontrado" texto="Tente buscar por outro nome ou categoria." />
      ) : (
        <>
          <SecaoGrupos titulo="Em andamento" grupos={emAndamento} aoAbrir={abrirGrupo}
            contador={`${emAndamento.length} ${emAndamento.length === 1 ? 'ativo' : 'ativos'}`} />
          <SecaoGrupos titulo="Concluídos" grupos={concluidos} aoAbrir={abrirGrupo} contador={String(concluidos.length)} />
        </>
      )}
    </TelaBase>
  );
}
