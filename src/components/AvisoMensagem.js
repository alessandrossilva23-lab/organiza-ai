import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { tons } from '../styles/colors';
import { espacamento, raio } from '../styles/theme';

// aviso: { tipo: 'sucesso' | 'erro', texto }
export default function AvisoMensagem({ aviso }) {
  if (!aviso || !aviso.texto) return null;
  const t = aviso.tipo === 'sucesso' ? tons.verde : tons.vermelho;
  return (
    <View style={[estilos.caixa, { backgroundColor: t.fundo, borderColor: t.forte }]}>
      <Ionicons name={aviso.tipo === 'sucesso' ? 'checkmark-circle' : 'alert-circle'} size={20} color={t.texto} />
      <Text style={[estilos.texto, { color: t.texto }]}>{aviso.texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: raio.campo, padding: espacamento.m, marginBottom: espacamento.m },
  texto: { flex: 1, marginLeft: espacamento.p, fontSize: 14, fontWeight: '600' },
});
