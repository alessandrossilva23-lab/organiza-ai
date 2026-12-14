import React from 'react';
import { View, Text } from 'react-native';
import Avatar from './Avatar';
import { cores } from '../styles/colors';

// Até 3 avatares sobrepostos + "+N" com o restante. participantes: [{ nome }]
export default function PilhaAvatares({ participantes = [], maximo = 3, tamanho = 28 }) {
  const visiveis = participantes.slice(0, maximo);
  const resto = participantes.length - visiveis.length;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {visiveis.map((p, i) => (
        <View key={String(p.id_usuario) + i} style={{ marginLeft: i === 0 ? 0 : -8 }}>
          <Avatar nome={p.nome} tamanho={tamanho} borda />
        </View>
      ))}
      {resto > 0 ? (
        <View style={{
          marginLeft: -8, height: tamanho, minWidth: tamanho, paddingHorizontal: 6, borderRadius: tamanho / 2,
          backgroundColor: cores.azulClaro, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: cores.branco,
        }}>
          <Text style={{ color: cores.azulPrincipal, fontWeight: '800', fontSize: 11 }}>+{resto}</Text>
        </View>
      ) : null}
    </View>
  );
}
