import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, tons } from '../styles/colors';
import { cartaoBase, espacamento, fonte } from '../styles/theme';
import { NOMES_MESES, montarCelulasDoMes, hojeTexto } from '../utils/datas';
import { situacaoTarefa } from '../utils/resumos';

const DIAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const URGENCIA = ['atraso', 'atencao', 'afazer', 'feita']; // o ponto do dia mostra a situação mais urgente

// Cor do ponto de um dia, conforme as tarefas que vencem nele.
function tomDoDia(tarefas) {
  const situacoes = tarefas.map((t) => situacaoTarefa(t));
  return URGENCIA.map((chave) => situacoes.find((s) => s.chave === chave)).find(Boolean).tom;
}

// Calendário de um mês.
// tarefasPorDia: { 'AAAA-MM-DD': [tarefas] } | selecionado: 'AAAA-MM-DD'
// aoSelecionar(data) | aoMudarMes(-1 ou 1)
export default function CalendarioMes({ ano, mes, selecionado, tarefasPorDia, aoSelecionar, aoMudarMes }) {
  const hoje = hojeTexto();

  return (
    <View style={estilos.cartao}>
      <View style={estilos.topo}>
        <TouchableOpacity onPress={() => aoMudarMes(-1)} style={estilos.seta} accessibilityLabel="Mês anterior">
          <Ionicons name="chevron-back" size={22} color={cores.azulEscuro} />
        </TouchableOpacity>
        <Text style={fonte.subtitulo}>{NOMES_MESES[mes]} {ano}</Text>
        <TouchableOpacity onPress={() => aoMudarMes(1)} style={estilos.seta} accessibilityLabel="Próximo mês">
          <Ionicons name="chevron-forward" size={22} color={cores.azulEscuro} />
        </TouchableOpacity>
      </View>

      <View style={estilos.grade}>
        {DIAS_SEMANA.map((d, i) => <Text key={`semana-${i}`} style={estilos.diaSemana}>{d}</Text>)}
        {montarCelulasDoMes(ano, mes).map((celula, i) => {
          if (!celula) return <View key={`vazio-${i}`} style={estilos.celula} />;
          const tarefas = tarefasPorDia[celula.data] || [];
          const ativo = celula.data === selecionado;
          return (
            <TouchableOpacity key={celula.data} style={estilos.celula} onPress={() => aoSelecionar(celula.data)}>
              <View style={[estilos.dia, celula.data === hoje && estilos.hoje, ativo && estilos.selecionado]}>
                <Text style={[estilos.numero, ativo && { color: cores.branco }]}>{celula.dia}</Text>
              </View>
              <View style={[estilos.ponto, { backgroundColor: tarefas.length ? tons[tomDoDia(tarefas)].forte : 'transparent' }]} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: { ...cartaoBase, marginBottom: espacamento.m },
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: espacamento.m },
  seta: { width: 36, height: 36, borderRadius: 18, backgroundColor: cores.azulClaro, alignItems: 'center', justifyContent: 'center' },
  grade: { flexDirection: 'row', flexWrap: 'wrap' },
  diaSemana: { width: '14.2857%', textAlign: 'center', fontSize: 12, fontWeight: '700', color: cores.textoSuave, marginBottom: espacamento.p },
  celula: { width: '14.2857%', alignItems: 'center', paddingVertical: 3 },
  dia: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  hoje: { borderWidth: 2, borderColor: cores.azulPrincipal },
  selecionado: { backgroundColor: cores.azulPrincipal },
  numero: { fontSize: 14, fontWeight: '600', color: cores.texto },
  ponto: { width: 6, height: 6, borderRadius: 3, marginTop: 2 },
});
