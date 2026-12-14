import React from 'react';
import { View, Text } from 'react-native';
import { cores, coresAvatar } from '../styles/colors';

// Círculo com iniciais. A cor é sempre a mesma para o mesmo nome.
export default function Avatar({ nome = '?', tamanho = 40, borda = false }) {
  const iniciais = nome.trim().split(' ').filter(Boolean).slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join('') || '?';
  const soma = nome.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return (
    <View style={{
      width: tamanho, height: tamanho, borderRadius: tamanho / 2, backgroundColor: coresAvatar[soma % coresAvatar.length],
      alignItems: 'center', justifyContent: 'center', borderWidth: borda ? 2 : 0, borderColor: cores.branco,
    }}>
      <Text style={{ color: cores.branco, fontWeight: '800', fontSize: tamanho * 0.34 }}>{iniciais}</Text>
    </View>
  );
}
