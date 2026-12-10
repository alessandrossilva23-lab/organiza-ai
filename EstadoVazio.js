import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BotaoPrimario from './BotaoPrimario';
import { cores, espacamento, cartaoBase, fonte } from '../tema';

// Tela vazia = convite para agir.
export default function EstadoVazio({ icone = 'file-tray-outline', titulo, texto, tituloAcao, aoAcionar }) {
  return (
    <View style={[cartaoBase, estilos.caixa]}>
      <View style={estilos.icone}><Ionicons name={icone} size={30} color={cores.azulPrincipal} /></View>
      <Text style={[fonte.subtitulo, { textAlign: 'center' }]}>{titulo}</Text>
      {texto ? <Text style={[fonte.corpo, { textAlign: 'center', marginVertical: espacamento.p }]}>{texto}</Text> : null}
      {tituloAcao ? <BotaoPrimario titulo={tituloAcao} aoPressionar={aoAcionar} estiloExtra={{ alignSelf: 'stretch', marginTop: espacamento.p }} /> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { alignItems: 'center', padding: espacamento.g },
  icone: { width: 64, height: 64, borderRadius: 20, backgroundColor: cores.azulClaro, alignItems: 'center', justifyContent: 'center', marginBottom: espacamento.m },
});
