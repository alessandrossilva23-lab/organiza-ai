import React from 'react';
import { Text } from 'react-native';
import { cores } from '../styles/colors';

// Texto azul clicável (ex.: "Ver todos ›", "+ Convidar").
export default function LinkTexto({ texto, aoPressionar }) {
  return (
    <Text onPress={aoPressionar} style={{ color: cores.azulPrincipal, fontWeight: '700' }}>
      {texto}
    </Text>
  );
}
