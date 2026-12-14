import React from 'react';
import { View, Text, TouchableOpacity, Share, StyleSheet } from 'react-native';
import { cores, espacamento, raio } from '../tema';

// Cartão tracejado com o código do grupo.
// "Compartilhar" abre o menu do celular, que já tem a opção Copiar (sem biblioteca extra).
export default function CartaoConvite({ codigo }) {
  function compartilhar() {
    Share.share({ message: `Código de convite do grupo: ${codigo}` });
  }

  return (
    <View style={estilos.cartao}>
      <View style={{ flex: 1 }}>
        <Text style={estilos.rotulo}>Código de convite do grupo</Text>
        <Text style={estilos.codigo}>{codigo}</Text>
        <Text style={estilos.dica}>Envie este código para adicionar alguém</Text>
      </View>
      <TouchableOpacity onPress={compartilhar} style={estilos.botao} accessibilityRole="button">
        <Text style={estilos.botaoTexto}>Compartilhar</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: cores.azulClaro, borderRadius: raio.cartao,
    borderWidth: 2, borderStyle: 'dashed', borderColor: cores.azulPrincipal, padding: espacamento.m, marginBottom: espacamento.m,
  },
  rotulo: { color: cores.azulPrincipal, fontSize: 12, fontWeight: '700' },
  codigo: { color: cores.azulEscuro, fontSize: 30, fontWeight: '800', letterSpacing: 1, marginVertical: 2 },
  dica: { color: cores.textoSuave, fontSize: 12 },
  botao: { backgroundColor: cores.azulPrincipal, borderRadius: raio.pilula, paddingHorizontal: 16, paddingVertical: 11, marginLeft: espacamento.p },
  botaoTexto: { color: cores.branco, fontWeight: '700' },
});
