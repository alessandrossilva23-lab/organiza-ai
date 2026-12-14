import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Degrade from './Degrade';
import BarraProgresso from './BarraProgresso';
import { cores } from '../styles/colors';
import { espacamento, raio } from '../styles/theme';
import { plural } from '../utils/resumos';

// Ficha pequena com uma bolinha colorida (Feitas / Atenção / Atraso).
function Ficha({ cor, texto }) {
  return (
    <View style={estilos.ficha}>
      <View style={[estilos.ponto, { backgroundColor: cor }]} />
      <Text style={estilos.fichaTexto}>{texto}</Text>
    </View>
  );
}

// Cartão azul do topo dos detalhes do grupo. resumo = calcularResumoGrupo(tarefas)
export default function CartaoProgressoGrupo({ resumo }) {
  return (
    <Degrade style={estilos.cartao}>
      <View style={estilos.linha}>
        <Text style={estilos.rotulo}>Progresso do grupo</Text>
        <Text style={estilos.percentual}>{Math.round(resumo.progresso * 100)}% feito</Text>
      </View>
      <Text style={estilos.titulo}>{resumo.feitas} de {plural(resumo.total, 'tarefa', 'tarefas')}</Text>
      <BarraProgresso valor={resumo.progresso} tom="verde" trilha={cores.brancoTrilha} />
      <View style={[estilos.linha, { marginTop: espacamento.m }]}>
        <Ficha cor={cores.verde} texto={`${resumo.feitas} Feitas`} />
        <Ficha cor={cores.alerta} texto={`${resumo.atencao} Atenção`} />
        <Ficha cor={cores.erro} texto={`${resumo.atrasadas} Atraso`} />
      </View>
    </Degrade>
  );
}

const estilos = StyleSheet.create({
  cartao: { borderRadius: raio.cartao, padding: espacamento.m, marginBottom: espacamento.m },
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rotulo: { color: cores.azulClaro, fontWeight: '600' },
  percentual: {
    color: cores.branco, fontWeight: '700', fontSize: 12, backgroundColor: cores.brancoVidro,
    paddingHorizontal: 12, paddingVertical: 4, borderRadius: raio.pilula, overflow: 'hidden',
  },
  titulo: { color: cores.branco, fontSize: 26, fontWeight: '800', marginVertical: espacamento.p },
  ficha: { flexDirection: 'row', alignItems: 'center', backgroundColor: cores.brancoVidro, borderRadius: raio.pilula, paddingHorizontal: 10, paddingVertical: 7 },
  fichaTexto: { color: cores.branco, fontWeight: '700', fontSize: 12 },
  ponto: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
});
