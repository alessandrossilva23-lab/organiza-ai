import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Selo from './Selo';
import { cores, tons } from '../styles/colors';
import { espacamento, cartaoBase, fonte } from '../styles/theme';
import { situacaoTarefa, subtituloTarefa } from '../utils/resumos';

// tarefa: { titulo, status, data_vencimento, nome_responsavel }
// prefixo: texto que substitui o nome do responsável no subtítulo (ex.: nome do grupo)
export default function TaskCard({ tarefa, prefixo, aoPressionar, aoAlternarStatus }) {
  const situacao = situacaoTarefa(tarefa);
  const tom = tons[situacao.tom];
  const concluida = situacao.chave === 'feita';

  return (
    <TouchableOpacity style={estilos.cartao} onPress={aoPressionar} activeOpacity={0.9}>
      <TouchableOpacity
        onPress={aoAlternarStatus}
        accessibilityLabel={concluida ? 'Reabrir tarefa' : 'Concluir tarefa'}
        style={[estilos.caixa, { borderColor: tom.forte, backgroundColor: concluida ? tom.forte : tom.fundo }]}
      >
        {concluida ? <Ionicons name="checkmark" size={18} color={cores.branco} /> : null}
      </TouchableOpacity>
      <View style={{ flex: 1, marginRight: espacamento.p }}>
        <Text style={[fonte.subtitulo, concluida && estilos.riscado]} numberOfLines={1}>{tarefa.titulo}</Text>
        <Text style={[fonte.pequeno, situacao.chave === 'atraso' && { color: cores.erro }]} numberOfLines={1}>
          {subtituloTarefa(tarefa, prefixo)}
        </Text>
      </View>
      <Selo texto={situacao.texto} tom={situacao.tom} />
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: { ...cartaoBase, flexDirection: 'row', alignItems: 'center', marginBottom: espacamento.p + 2, paddingVertical: 14 },
  caixa: { width: 28, height: 28, borderRadius: 8, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginRight: espacamento.m },
  riscado: { textDecorationLine: 'line-through', color: cores.textoSuave },
});
