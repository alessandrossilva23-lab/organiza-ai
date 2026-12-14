import React from 'react';
import { View } from 'react-native';
import { cores, tons } from '../styles/colors';

// valor de 0 a 1. A cor da barra segue o tom (verde, ambar, vermelho, azul).
export default function BarraProgresso({ valor = 0, tom = 'verde', altura = 8, trilha = cores.azulClaro }) {
  const largura = `${Math.max(0, Math.min(1, valor)) * 100}%`;
  return (
    <View style={{ height: altura, borderRadius: altura / 2, backgroundColor: trilha, overflow: 'hidden' }}>
      <View style={{ width: largura, height: '100%', borderRadius: altura / 2, backgroundColor: tons[tom].forte }} />
    </View>
  );
}
