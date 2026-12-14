// Ponto de entrada do app.
//   SafeAreaProvider -> medidas das bordas da tela (barra de status, botões do Android)
//   SessaoProvider   -> quem está logado
//   DadosProvider    -> grupos e tarefas do usuário
//   AppNavigation    -> telas e abas
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { supabaseConfigurado } from './src/services/supabase';
import { SessaoProvider } from './src/contexts/SessaoContext';
import { DadosProvider } from './src/contexts/DadosContext';
import AppNavigation from './src/navigation/AppNavigation';
import ConfiguracaoPendenteScreen from './src/screens/ConfiguracaoPendenteScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {supabaseConfigurado ? (
        <SessaoProvider>
          <DadosProvider>
            <AppNavigation />
          </DadosProvider>
        </SessaoProvider>
      ) : (
        <ConfiguracaoPendenteScreen />
      )}
    </SafeAreaProvider>
  );
}
