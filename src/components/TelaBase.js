import React, { useState } from 'react';
import { SafeAreaView, ScrollView, KeyboardAvoidingView, RefreshControl, StatusBar, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CabecalhoTela from './CabecalhoTela';
import { cores } from '../styles/colors';
import { espacamento } from '../styles/theme';

// Moldura das telas: fundo, rolagem, teclado e cabeçalho.
// comAbas: reserva espaço para a barra de abas flutuante.
// aoAtualizar: se passada, a tela ganha "puxe para atualizar" (função assíncrona).
export default function TelaBase({ titulo, aoVoltar, acaoDireita, logo, comAbas = false, aoAtualizar, children }) {
  const margens = useSafeAreaInsets();
  const [atualizando, setAtualizando] = useState(false);

  async function atualizar() {
    setAtualizando(true);
    try {
      await aoAtualizar();
    } finally {
      setAtualizando(false);
    }
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[estilos.conteudo, { paddingBottom: (comAbas ? 120 : espacamento.gg) + margens.bottom }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={aoAtualizar ? (
            <RefreshControl refreshing={atualizando} onRefresh={atualizar} colors={[cores.azulPrincipal]} tintColor={cores.azulPrincipal} />
          ) : undefined}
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
