import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Avatar from './Avatar';
import Selo from './Selo';
import { cores } from '../styles/colors';
import { espacamento, cartaoBase, fonte } from '../styles/theme';
import { PAPEL } from '../utils/constantes';
import { calcularResumoMembro } from '../utils/resumos';

// participante: { nome, papel } | tarefas: tarefas pelas quais ele é responsável
export default function ItemParticipante({ participante, tarefas = [], ehVoce }) {
  const resumo = calcularResumoMembro(tarefas);
  const admin = participante.papel === PAPEL.ADMIN;
  return (
    <View style={estilos.item}>
      <View style={{ marginRight: espacamento.m }}><Avatar nome={participante.nome} tamanho={44} /></View>
      <View style={{ flex: 1, marginRight: espacamento.p }}>
        <Text style={fonte.subtitulo} numberOfLines={1}>{participante.nome}{ehVoce ? ' (Você)' : ''}</Text>
        <Text style={[fonte.pequeno, resumo.tomSubtitulo === 'vermelho' && { color: cores.erro }]} numberOfLines={1}>{resumo.subtitulo}</Text>
      </View>
      {admin ? <Selo texto="Admin" tom="azul" /> : <Selo texto={resumo.selo.texto} tom={resumo.selo.tom} />}
    </View>
  );
}

const estilos = StyleSheet.create({
  item: { ...cartaoBase, flexDirection: 'row', alignItems: 'center', marginBottom: espacamento.p + 2, paddingVertical: 14 },
});
