import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { cores } from '../styles/colors';
import { espacamento, raio, fonte } from '../styles/theme';

// Campo com rótulo, destaque azul ao focar e mensagem de erro. Aceita as props do TextInput.
export default function Input({ rotulo, erro, multiline, ...resto }) {
  const [foco, setFoco] = useState(false);
  return (
    <View style={{ marginBottom: espacamento.m }}>
      <Text style={fonte.rotulo}>{rotulo}</Text>
      <TextInput
        placeholderTextColor={cores.textoSuave}
        multiline={multiline}
        onFocus={() => setFoco(true)}
        onBlur={() => setFoco(false)}
        style={[estilos.campo, multiline && estilos.multilinha, foco && estilos.foco, erro ? estilos.erro : null]}
        {...resto}
      />
      {erro ? <Text style={estilos.textoErro}>{erro}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  campo: {
    marginTop: espacamento.p, backgroundColor: cores.azulClaro, borderWidth: 1.5, borderColor: 'transparent',
    borderRadius: raio.campo, paddingHorizontal: espacamento.m, paddingVertical: 13, fontSize: 16, color: cores.texto,
  },
  multilinha: { minHeight: 92, textAlignVertical: 'top' },
  foco: { borderColor: cores.azulPrincipal, backgroundColor: cores.azulFoco },
  erro: { borderColor: cores.erro },
  textoErro: { color: cores.erro, fontSize: 13, marginTop: espacamento.pp },
});
