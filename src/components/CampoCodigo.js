import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { cores } from '../styles/colors';
import { espacamento } from '../styles/theme';
import { normalizarCodigo } from '../utils/codigoConvite';

// Seis caixinhas (ABC-123) que mostram o código digitado.
// Um TextInput quase transparente fica por cima das caixas e captura o teclado.
// codigo: texto já no formato ABC-123 | aoMudar(novoCodigo): recebe o código já formatado
export default function CampoCodigo({ codigo, aoMudar }) {
  const caracteres = codigo.replace('-', '').split('');

  const caixa = (i) => (
    <View key={i} style={[estilos.caixa, i === caracteres.length && estilos.caixaAtiva]}>
      <Text style={estilos.caractere}>{caracteres[i] || ''}</Text>
    </View>
  );

  return (
    <View style={estilos.area}>
      <View style={estilos.caixas}>
        {[0, 1, 2].map(caixa)}
        <Text style={estilos.hifen}>-</Text>
        {[3, 4, 5].map(caixa)}
      </View>
      <TextInput
        value={codigo}
        onChangeText={(texto) => aoMudar(normalizarCodigo(texto))}
        style={estilos.entradaOculta}
        autoCapitalize="characters"
        autoCorrect={false}
        maxLength={7}
        caretHidden
        accessibilityLabel="Código do grupo"
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  area: { alignSelf: 'stretch', marginVertical: espacamento.m },
  caixas: { flexDirection: 'row', alignItems: 'center' },
  caixa: {
    flex: 1, height: 54, marginHorizontal: 3, borderRadius: 12, backgroundColor: cores.azulClaro, borderWidth: 2,
    borderColor: cores.azulPrincipal, alignItems: 'center', justifyContent: 'center',
  },
  caixaAtiva: { backgroundColor: cores.branco },
  caractere: { fontSize: 22, fontWeight: '700', color: cores.texto },
  hifen: { fontSize: 22, fontWeight: '800', color: cores.azulPrincipal, marginHorizontal: 2 },
  entradaOculta: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.02, fontSize: 40 },
});
