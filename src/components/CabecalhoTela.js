import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../styles/colors';
import { espacamento, raio, sombra } from '../styles/theme';

export function LogoMarca({ tamanho = 32 }) {
  return (
    <View style={{ width: tamanho, height: tamanho, borderRadius: tamanho * 0.3, backgroundColor: cores.azulPrincipal, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name="checkmark-done" size={tamanho * 0.6} color={cores.branco} />
    </View>
  );
}

function BotaoCirculo({ icone, aoPressionar, rotulo }) {
  return (
    <TouchableOpacity onPress={aoPressionar} style={estilos.circulo} accessibilityLabel={rotulo} accessibilityRole="button">
      <Ionicons name={icone} size={22} color={cores.azulEscuro} />
    </TouchableOpacity>
  );
}

// Voltar (círculo) + título em pílula + ação opcional à direita.
// acaoDireita: { icone, aoPressionar, rotulo }
export default function CabecalhoTela({ titulo, aoVoltar, acaoDireita, logo }) {
  return (
    <View style={estilos.linha}>
      {aoVoltar ? <BotaoCirculo icone="chevron-back" aoPressionar={aoVoltar} rotulo="Voltar" /> : null}
      <View style={[estilos.pilula, aoVoltar && { marginLeft: espacamento.p }]}>
        {logo ? <View style={{ marginRight: espacamento.p }}><LogoMarca /></View> : null}
        <Text style={estilos.titulo} numberOfLines={1}>{titulo}</Text>
      </View>
      <View style={{ flex: 1 }} />
      {acaoDireita ? <BotaoCirculo icone={acaoDireita.icone} aoPressionar={acaoDireita.aoPressionar} rotulo={acaoDireita.rotulo} /> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', marginBottom: espacamento.m },
  circulo: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: cores.branco,
    borderWidth: 1, borderColor: cores.borda, alignItems: 'center', justifyContent: 'center', ...sombra,
  },
  pilula: {
    flexDirection: 'row', alignItems: 'center', maxWidth: '70%', backgroundColor: cores.branco, borderRadius: raio.pilula,
    borderWidth: 1, borderColor: cores.borda, paddingHorizontal: 18, paddingVertical: 10, ...sombra,
  },
  titulo: { fontSize: 18, fontWeight: '700', color: cores.texto },
});
