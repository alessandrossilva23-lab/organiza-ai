import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { cores } from '../styles/colors';
import { raio } from '../styles/theme';

// Opção arredondada (categorias, filtros, responsável).
export default function Chip({ rotulo, ativo, aoPressionar }) {
  return (
    <TouchableOpacity onPress={aoPressionar} activeOpacity={0.8} style={[estilos.chip, ativo && estilos.ativo]}>
      <Text style={[estilos.texto, ativo && { color: cores.branco }]}>{rotulo}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  chip: { backgroundColor: cores.azulClaro, borderRadius: raio.pilula, paddingHorizontal: 18, paddingVertical: 9, marginRight: 8, marginBottom: 8 },
  ativo: { backgroundColor: cores.azulPrincipal },
  texto: { color: cores.azulPrincipal, fontWeight: '700', fontSize: 14 },
});
