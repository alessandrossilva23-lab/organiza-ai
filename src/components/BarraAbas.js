import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cores } from '../styles/colors';
import { raio, sombra } from '../styles/theme';

const ABAS = [
  { chave: 'Inicio', rotulo: 'Início', icone: 'home' },
  { chave: 'Grupos', rotulo: 'Grupos', icone: 'people' },
  { chave: 'Tarefas', rotulo: 'Tarefas', icone: 'checkbox' },
  { chave: 'Perfil', rotulo: 'Perfil', icone: 'person' },
];

// Barra flutuante inferior, usada como tabBar da navegação (navigation/AppNavigation.js).
export default function BarraAbas({ abaAtiva, aoSelecionar }) {
  const margens = useSafeAreaInsets(); // não deixa a barra ficar sob os botões do Android
  return (
    <View style={[estilos.barra, { bottom: 16 + margens.bottom }]} pointerEvents="box-none">
      <View style={estilos.cartao}>
        {ABAS.map((aba) => {
          const ativa = aba.chave === abaAtiva;
          return (
            <TouchableOpacity key={aba.chave} onPress={() => aoSelecionar(aba.chave)} style={[estilos.aba, ativa && estilos.abaAtiva]} accessibilityRole="tab">
              <Ionicons name={ativa ? aba.icone : `${aba.icone}-outline`} size={22} color={ativa ? cores.azulEscuro : cores.texto} />
              <Text style={[estilos.rotulo, ativa && { color: cores.azulEscuro }]}>{aba.rotulo}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: { position: 'absolute', left: 16, right: 16, bottom: 16 },
  cartao: {
    flexDirection: 'row', backgroundColor: cores.branco, borderRadius: 30, borderWidth: 1, borderColor: cores.borda,
    padding: 6, ...sombra, shadowOpacity: 0.14,
  },
  aba: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: raio.pilula },
  abaAtiva: { backgroundColor: cores.azulSelecionado },
  rotulo: { fontSize: 11, fontWeight: '700', color: cores.texto, marginTop: 2 },
});
