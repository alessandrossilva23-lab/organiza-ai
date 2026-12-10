import React from 'react';
import { View } from 'react-native';
import { cores } from '../tema';

// Degradê azul de botões e do cartão de progresso.
// Se o expo-linear-gradient não carregar, usa azul sólido e o app continua funcionando.
let LinearGradient = null;
try {
  LinearGradient = require('expo-linear-gradient').LinearGradient;
} catch (e) {
  LinearGradient = null;
}

export default function Degrade({ style, children }) {
  if (!LinearGradient) {
    return <View style={[style, { backgroundColor: cores.azulPrincipal }]}>{children}</View>;
  }
  return (
    <LinearGradient colors={[cores.azulPrincipal, cores.azulEscuro]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={style}>
      {children}
    </LinearGradient>
  );
}
