import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../styles/colors';
import { espacamento, raio } from '../styles/theme';

// Campo de busca com lupa (filtra a lista na própria tela).
export default function CampoBusca({ valor, aoMudar, placeholder }) {
  return (
    <View style={estilos.caixa}>
      <Ionicons name="search" size={20} color={cores.azulPrincipal} />
      <TextInput
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={cores.textoSuave}
        style={estilos.campo}
        autoCorrect={false}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: cores.azulClaro, borderRadius: raio.campo,
    borderWidth: 1, borderColor: cores.borda, paddingHorizontal: espacamento.m, marginBottom: espacamento.m,
  },
  campo: { flex: 1, paddingVertical: 13, paddingLeft: espacamento.p, fontSize: 15, color: cores.texto },
});
