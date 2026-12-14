import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { tons } from '../styles/colors';
import { raio } from '../styles/theme';

// Etiqueta arredondada de situação. tom: 'verde' | 'ambar' | 'vermelho' | 'azul'
export default function Selo({ texto, tom = 'azul' }) {
  const t = tons[tom];
  return <Text style={[estilos.selo, { backgroundColor: t.fundo, color: t.texto }]}>{texto}</Text>;
}

const estilos = StyleSheet.create({
  selo: { fontSize: 12, fontWeight: '700', paddingHorizontal: 12, paddingVertical: 5, borderRadius: raio.pilula, overflow: 'hidden' },
});
