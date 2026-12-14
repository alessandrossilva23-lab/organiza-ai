import React from 'react';
import TelaBase from '../components/TelaBase';
import EstadoVazio from '../components/EstadoVazio';

// Aparece no lugar do app quando o arquivo .env.local ainda não foi criado.
export default function ConfiguracaoPendenteScreen() {
  return (
    <TelaBase>
      <EstadoVazio
        icone="settings-outline"
        titulo="Falta configurar o Supabase"
        texto={'Crie o arquivo .env.local na raiz do projeto com EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY (modelo em .env.example). Depois reinicie com: npx expo start -c'}
      />
    </TelaBase>
  );
}
