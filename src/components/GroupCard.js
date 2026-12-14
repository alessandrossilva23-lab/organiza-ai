import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BarraProgresso from './BarraProgresso';
import PilhaAvatares from './PilhaAvatares';
import Selo from './Selo';
import { cores, tons } from '../styles/colors';
import { espacamento, cartaoBase, fonte } from '../styles/theme';
import { calcularResumoGrupo, plural } from '../utils/resumos';

// grupo: { nome_grupo, categoria, participantes: [], tarefas: [] }
export default function GroupCard({ grupo, aoPressionar }) {
  const resumo = calcularResumoGrupo(grupo.tarefas);
  const tom = tons[resumo.status.tom];
  const participantes = grupo.participantes || [];

  // Ícone do cartão muda conforme a situação do grupo.
  const icone = resumo.status.tom === 'vermelho'
    ? { nome: 'alert-circle-outline', fundo: cores.erroClaro, cor: cores.erro }
    : resumo.status.tom === 'ambar'
      ? { nome: 'document-text-outline', fundo: cores.alertaClaro, cor: cores.alerta }
      : { nome: 'checkmark', fundo: cores.azulClaro, cor: cores.azulPrincipal };

  const subtitulo = [grupo.categoria, plural(participantes.length, 'participante', 'participantes')].filter(Boolean).join(' • ');
  const corPrazo = resumo.status.tom === 'vermelho' || resumo.status.tom === 'ambar' ? tom.texto : cores.textoSuave;

  return (
    <TouchableOpacity style={estilos.cartao} onPress={aoPressionar} activeOpacity={0.9}>
      <View style={estilos.topo}>
        <View style={[estilos.icone, { backgroundColor: icone.fundo }]}>
          <Ionicons name={icone.nome} size={24} color={icone.cor} />
        </View>
        <View style={{ flex: 1, marginRight: espacamento.p }}>
          <Text style={fonte.subtitulo} numberOfLines={1}>{grupo.nome_grupo}</Text>
          <Text style={fonte.corpo} numberOfLines={1}>{subtitulo}</Text>
        </View>
        <Selo texto={resumo.status.texto} tom={resumo.status.tom} />
      </View>

      <View style={estilos.progressoLinha}>
        <Text style={fonte.pequeno}>Progresso das tarefas</Text>
        <Text style={[estilos.contagem, { color: tom.texto }]}>{resumo.feitas}/{resumo.total} feitas</Text>
      </View>
      <BarraProgresso valor={resumo.progresso} tom={resumo.status.tom} />

      <View style={estilos.rodape}>
        <PilhaAvatares participantes={participantes} />
        <Text style={[fonte.pequeno, { color: corPrazo }]}>{resumo.textoPrazo}</Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: { ...cartaoBase, marginBottom: espacamento.m },
  topo: { flexDirection: 'row', alignItems: 'center', marginBottom: espacamento.m },
  icone: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: espacamento.m },
  progressoLinha: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  contagem: { fontSize: 13, fontWeight: '800' },
  rodape: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: espacamento.m },
});
