import React from 'react';
import { View } from 'react-native';
import BotaoPrimario from './BotaoPrimario';
import { espacamento } from '../tema';

// Par de botões "Criar grupo" + "Entrar com código" (Início e Meus grupos).
export default function AtalhosGrupo({ navegar, estilo }) {
  return (
    <View style={[{ flexDirection: 'row' }, estilo]}>
      <BotaoPrimario titulo="Criar grupo" icone="add" aoPressionar={() => navegar('CriarGrupo')}
        estiloExtra={{ flex: 1, marginRight: espacamento.p }} />
      <BotaoPrimario titulo="Entrar com código" variante="contorno" aoPressionar={() => navegar('EntrarGrupo')}
        estiloExtra={{ flex: 1, marginLeft: espacamento.p }} />
    </View>
  );
}
