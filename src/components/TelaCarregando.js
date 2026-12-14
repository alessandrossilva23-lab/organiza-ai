import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { cores } from '../styles/colors';
import { espacamento, fonte } from '../styles/theme';

// Tela cheia com o indicador de carregamento.
export default function TelaCarregando({ texto = 'Carregando...' }) {
  return (
    <View style={estilos.tela}>
      <ActivityIndicator size="large" color={cores.azulPrincipal} />
      <Text style={[fonte.corpo, { marginTop: espacamento.m }]}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: cores.fundo },
});
