import React from 'react';
import { SafeAreaView, ScrollView, KeyboardAvoidingView, StatusBar, Platform, StyleSheet } from 'react-native';
import CabecalhoTela from './CabecalhoTela';
import { cores, espacamento } from '../tema';

// Moldura das telas: fundo, rolagem, teclado e cabeçalho.
// comAbas: reserva espaço para a barra de abas flutuante.
export default function TelaBase({ titulo, aoVoltar, acaoDireita, logo, comAbas = false, children }) {
  return (
    <SafeAreaView style={estilos.tela}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[estilos.conteudo, { paddingBottom: comAbas ? 120 : espacamento.gg }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {titulo ? <CabecalhoTela titulo={titulo} aoVoltar={aoVoltar} acaoDireita={acaoDireita} logo={logo} /> : null}
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: {
    padding: espacamento.m,
    paddingTop: espacamento.m + (Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0),
  },
});
