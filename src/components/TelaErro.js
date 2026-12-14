import React from 'react';
import { View, StyleSheet } from 'react-native';
import EstadoVazio from './EstadoVazio';
import { cores } from '../styles/colors';
import { espacamento } from '../styles/theme';

// Tela cheia para erro (falha de internet, grupo que não existe mais...).
export default function TelaErro({ mensagem, aoTentarDeNovo, textoBotao = 'Tentar de novo' }) {
  return (
    <View style={estilos.tela}>
      <EstadoVazio icone="cloud-offline-outline" titulo="Ops, algo deu errado" texto={mensagem}
        tituloAcao={textoBotao} aoAcionar={aoTentarDeNovo} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, justifyContent: 'center', padding: espacamento.m, backgroundColor: cores.fundo },
});
