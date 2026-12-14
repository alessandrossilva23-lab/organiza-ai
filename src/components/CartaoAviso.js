import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { tons } from '../styles/colors';
import { cartaoBase, espacamento, fonte } from '../styles/theme';

// aviso: { icone, tom, titulo, texto } (veja utils/avisos.js)
export default function CartaoAviso({ aviso, aoPressionar }) {
  const tom = tons[aviso.tom];
  return (
    <TouchableOpacity style={estilos.cartao} onPress={aoPressionar} activeOpacity={0.9}>
      <View style={[estilos.icone, { backgroundColor: tom.fundo }]}>
        <Ionicons name={aviso.icone} size={24} color={tom.forte} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={fonte.subtitulo}>{aviso.titulo}</Text>
        <Text style={fonte.corpo} numberOfLines={2}>{aviso.texto}</Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: { ...cartaoBase, flexDirection: 'row', alignItems: 'center', marginBottom: espacamento.p + 2, paddingVertical: 14 },
  icone: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: espacamento.m },
});
