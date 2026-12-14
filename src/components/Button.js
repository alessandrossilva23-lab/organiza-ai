import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Degrade from './Degrade';
import { cores } from '../styles/colors';
import { espacamento, raio } from '../styles/theme';

// variante: 'primario' (degradê) | 'contorno' | 'secundario' | 'perigo' | 'link'
const VARIANTES = {
  contorno: { caixa: { backgroundColor: cores.branco, borderWidth: 2, borderColor: cores.azulPrincipal }, texto: cores.azulPrincipal },
  secundario: { caixa: { backgroundColor: cores.azulClaro }, texto: cores.azulEscuro },
  perigo: { caixa: { backgroundColor: cores.branco, borderWidth: 2, borderColor: cores.erro }, texto: cores.erro },
  link: { caixa: { backgroundColor: 'transparent' }, texto: cores.textoSuave },
};

export default function Button({ titulo, aoPressionar, variante = 'primario', icone, desabilitado = false, estiloExtra }) {
  const ehPrimario = variante === 'primario';
  const corTexto = ehPrimario ? cores.branco : VARIANTES[variante].texto;
  const conteudo = (
    <View style={estilos.conteudo}>
      {icone ? <Ionicons name={icone} size={20} color={corTexto} style={{ marginRight: espacamento.p }} /> : null}
      <Text style={[estilos.texto, { color: corTexto }]}>{titulo}</Text>
    </View>
  );

  return (
    <TouchableOpacity
      onPress={aoPressionar}
      disabled={desabilitado}
      activeOpacity={0.85}
      accessibilityRole="button"
      style={[estilos.botao, desabilitado && { opacity: 0.45 }, estiloExtra]}
    >
      {ehPrimario ? (
        <Degrade style={estilos.preenchimento}>{conteudo}</Degrade>
      ) : (
        <View style={[estilos.preenchimento, VARIANTES[variante].caixa]}>{conteudo}</View>
      )}
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: { marginBottom: espacamento.p },
  preenchimento: { minHeight: 52, borderRadius: raio.pilula, paddingHorizontal: espacamento.g, alignItems: 'center', justifyContent: 'center' },
  conteudo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  texto: { fontSize: 16, fontWeight: '700' },
});
