import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PilhaAvatares from './PilhaAvatares';
import LinkTexto from './LinkTexto';
import { cartaoBase, espacamento, fonte } from '../styles/theme';
import { plural } from '../utils/resumos';

// Cartão com avatares, total de participantes e o link "Ver todos".
export default function FaixaParticipantes({ participantes = [], aoVerTodos }) {
  return (
    <View style={estilos.cartao}>
      <PilhaAvatares participantes={participantes} maximo={4} tamanho={32} />
      <Text style={[fonte.subtitulo, { flex: 1, marginLeft: espacamento.m }]}>
        {plural(participantes.length, 'participante', 'participantes')}
      </Text>
      <LinkTexto texto="Ver todos ›" aoPressionar={aoVerTodos} />
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: { ...cartaoBase, flexDirection: 'row', alignItems: 'center', marginBottom: espacamento.g, paddingVertical: 12 },
});
