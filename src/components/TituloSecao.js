import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { espacamento, fonte } from '../styles/theme';

// Título de uma seção da tela, com algo opcional à direita (link, contador...).
export default function TituloSecao({ titulo, direita }) {
  return (
    <View style={estilos.linha}>
      <Text style={fonte.subtitulo}>{titulo}</Text>
      {direita || null}
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: espacamento.m },
});
