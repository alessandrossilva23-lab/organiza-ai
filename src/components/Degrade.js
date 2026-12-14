import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { cores } from '../styles/colors';

// Degradê azul de botões e do cartão de progresso.
export default function Degrade({ style, children }) {
  return (
    <LinearGradient colors={[cores.azulPrincipal, cores.azulEscuro]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={style}>
      {children}
    </LinearGradient>
  );
}
