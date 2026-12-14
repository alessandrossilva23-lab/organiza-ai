import React from 'react';
import { View } from 'react-native';
import Button from './Button';
import { espacamento } from '../styles/theme';

// Par de botões "Criar grupo" + "Entrar com código" (Início e Meus grupos).
export default function AtalhosGrupo({ navegar, estilo }) {
  return (
    <View style={[{ flexDirection: 'row' }, estilo]}>
      <Button titulo="Criar grupo" icone="add" aoPressionar={() => navegar('CriarGrupo')}
        estiloExtra={{ flex: 1, marginRight: espacamento.p }} />
      <Button titulo="Entrar com código" variante="contorno" aoPressionar={() => navegar('EntrarGrupo')}
        estiloExtra={{ flex: 1, marginLeft: espacamento.p }} />
    </View>
  );
}
