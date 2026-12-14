import React from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import TelaBase from '../components/TelaBase';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import { cores } from '../styles/colors';
import { espacamento, raio, cartaoBase, fonte } from '../styles/theme';

// usuario: { nome, email } | totalGrupos e tarefasFeitas vêm do banco | aoSair(): encerra a sessão
export default function PerfilScreen({ usuario, totalGrupos = 0, tarefasFeitas = 0, aoSair }) {
  function confirmarSaida() {
    Alert.alert('Sair da conta', 'Você precisará entrar de novo para acessar seus grupos.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => aoSair && aoSair() },
    ]);
  }

  return (
    <TelaBase titulo="Perfil" logo comAbas>
      <View style={[cartaoBase, estilos.cartao]}>
        <Avatar nome={usuario ? usuario.nome : '?'} tamanho={84} />
        <Text style={[fonte.titulo, { marginTop: espacamento.m }]}>{usuario ? usuario.nome : ''}</Text>
        <Text style={fonte.corpo}>{usuario ? usuario.email : ''}</Text>
        <View style={estilos.numeros}>
          <View style={estilos.numero}><Text style={estilos.valor}>{totalGrupos}</Text><Text style={fonte.pequeno}>Grupos</Text></View>
          <View style={estilos.numero}><Text style={estilos.valor}>{tarefasFeitas}</Text><Text style={fonte.pequeno}>Tarefas feitas</Text></View>
        </View>
      </View>
      <Button titulo="Sair da conta" variante="perigo" icone="log-out-outline" aoPressionar={confirmarSaida} estiloExtra={{ marginTop: espacamento.m }} />
    </TelaBase>
  );
}

const estilos = StyleSheet.create({
  cartao: { alignItems: 'center', padding: espacamento.g },
  numeros: { flexDirection: 'row', marginTop: espacamento.m },
  numero: { flex: 1, alignItems: 'center', backgroundColor: cores.azulClaro, borderRadius: raio.campo, paddingVertical: 12, marginHorizontal: 4 },
  valor: { fontSize: 24, fontWeight: '800', color: cores.azulPrincipal },
});
