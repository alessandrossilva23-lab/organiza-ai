import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Share, StyleSheet } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { cores } from '../styles/colors';
import { espacamento, raio } from '../styles/theme';

// Cartão tracejado com o código do grupo e o botão Copiar.
export default function CartaoConvite({ codigo }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await Clipboard.setStringAsync(codigo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch (erro) {
      Share.share({ message: `Código de convite do grupo: ${codigo}` }); // plano B: menu de compartilhar
    }
  }

  return (
    <View style={estilos.cartao}>
      <View style={{ flex: 1 }}>
        <Text style={estilos.rotulo}>Código de convite do grupo</Text>
        <Text style={estilos.codigo}>{codigo}</Text>
        <Text style={estilos.dica}>Envie este código para adicionar alguém</Text>
      </View>
      <TouchableOpacity onPress={copiar} style={[estilos.botao, copiado && { backgroundColor: cores.verde }]} accessibilityRole="button">
        <Text style={estilos.botaoTexto}>{copiado ? 'Copiado!' : 'Copiar'}</Text>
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
  botao: { backgroundColor: cores.azulPrincipal, borderRadius: raio.pilula, paddingHorizontal: 20, paddingVertical: 11 },
  botaoTexto: { color: cores.branco, fontWeight: '700' },
});
