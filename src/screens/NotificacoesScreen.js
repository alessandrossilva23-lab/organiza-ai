import React from 'react';
import { Text } from 'react-native';
import TelaBase from '../components/TelaBase';
import CartaoAviso from '../components/CartaoAviso';
import EstadoVazio from '../components/EstadoVazio';
import { espacamento, fonte } from '../styles/theme';

// Props: navegar(tela, params) | voltar() | aoAtualizar()
//        avisos: lista pronta de montarAvisos() em utils/avisos.js (prazos, tarefas novas, membros novos)
export default function NotificacoesScreen({ navegar, voltar, avisos = [], aoAtualizar }) {
  return (
    <TelaBase titulo="Notificações" aoVoltar={voltar} aoAtualizar={aoAtualizar} comAbas>
      <Text style={[fonte.corpo, { marginBottom: espacamento.m }]}>Prazos e novidades dos seus grupos.</Text>

      {avisos.length === 0 ? (
        <EstadoVazio icone="notifications-outline" titulo="Tudo em dia"
          texto="Quando houver prazos, tarefas novas ou novos membros, eles aparecem aqui." />
      ) : (
        avisos.map((a) => (
          <CartaoAviso key={a.chave} aviso={a} aoPressionar={() => navegar('DetalhesGrupo', { id_grupo: a.id_grupo })} />
        ))
      )}
    </TelaBase>
  );
}
