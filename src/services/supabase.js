// =====================================================================
// SUPABASE: conexão com o banco online. É o único arquivo que cria o cliente.
// A URL e a chave pública vêm do arquivo .env.local (veja .env.example).
// A chave pública é segura no app porque as regras de acesso (RLS)
// protegem os dados (supabase/schema.sql). NUNCA coloque a chave secreta aqui.
// =====================================================================
import 'expo-sqlite/localStorage/install'; // cria o localStorage onde a sessão fica guardada
import { AppState } from 'react-native';
import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
export const SUPABASE_CHAVE_PUBLICA = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';
export const supabaseConfigurado = SUPABASE_URL !== '' && SUPABASE_CHAVE_PUBLICA !== '';

// Sem configuração, usa valores de mentira só para o app abrir e mostrar a tela de aviso.
export const supabase = createClient(
  SUPABASE_URL || 'https://nao-configurado.supabase.co',
  SUPABASE_CHAVE_PUBLICA || 'chave-nao-configurada',
  {
    auth: {
      storage: localStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false, // no celular não existe URL para ler a sessão
    },
  },
);

// Renova a sessão só enquanto o app está aberto.
AppState.addEventListener('change', (estado) => {
  if (estado === 'active') supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});
