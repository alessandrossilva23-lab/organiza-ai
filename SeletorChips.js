import React from 'react';
import { View, StyleSheet } from 'react-native';
import Chip from './Chip';

// Linha de chips em que só um fica selecionado (categoria, filtro, responsável).
// opcoes: [{ valor, rotulo }] | valor: o selecionado | aoMudar(valor)
export default function SeletorChips({ opcoes, valor, aoMudar, estilo }) {
  return (
    <View style={[estilos.linha, estilo]}>
      {opcoes.map((o) => (
        <Chip key={String(o.valor)} rotulo={o.rotulo} ativo={o.valor === valor} aoPressionar={() => aoMudar(o.valor)} />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', flexWrap: 'wrap' },
});
