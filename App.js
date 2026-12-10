// =====================================================================
// PRÉ-VISUALIZAÇÃO DA ETAPA 3 (temporária)
// Navega pelas telas como o app final: Login → Início → abas.
// Na ETAPA 4 este arquivo é substituído por navegação real + sessão.
// O login aqui NÃO confere senha (só valida os campos). Os dados de exemplo
// só aparecem pelo link da tela de login e servem apenas para ver o layout.
// =====================================================================
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { cores } from './src/tema';
import BarraAbas from './src/components/BarraAbas';
import { estaConcluida } from './src/services/resumos';
import { USUARIO_EXEMPLO, criarGruposExemplo, alternarStatusExemplo, buscarGrupoExemplo } from './src/dadosExemplo';

import LoginScreen from './src/screens/LoginScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import HomeScreen from './src/screens/HomeScreen';
import GruposScreen from './src/screens/GruposScreen';
import CriarGrupoScreen from './src/screens/CriarGrupoScreen';
import DetalhesGrupoScreen from './src/screens/DetalhesGrupoScreen';
import ParticipantesScreen from './src/screens/ParticipantesScreen';
import EntrarGrupoScreen from './src/screens/EntrarGrupoScreen';
import MinhasTarefasScreen from './src/screens/MinhasTarefasScreen';
import PerfilScreen from './src/screens/PerfilScreen';
import FormTarefaScreen from './src/screens/FormTarefaScreen';

const TELAS = ['Login', 'Cadastro', 'Home', 'Grupos', 'CriarGrupo', 'DetalhesGrupo', 'Participantes', 'EntrarGrupo', 'MinhasTarefas', 'Perfil', 'FormTarefa'];
const TELAS_SEM_ABAS = ['Login', 'Cadastro', 'FormTarefa'];
const ABA_DA_TELA = { Home: 'Inicio', MinhasTarefas: 'Tarefas', Perfil: 'Perfil' }; // as demais telas pertencem à aba Grupos
const TELA_DA_ABA = { Inicio: 'Home', Grupos: 'Grupos', Tarefas: 'MinhasTarefas', Perfil: 'Perfil' };
const GRUPO_VAZIO = { nome_grupo: 'Seu grupo', codigo_convite: '---', participantes: [], tarefas: [] };

export default function App() {
  const [tela, setTela] = useState('Login');
  const [idGrupo, setIdGrupo] = useState(1);
  const [comExemplo, setComExemplo] = useState(false);
  const [gruposExemplo, setGruposExemplo] = useState(criarGruposExemplo);

  // ---------- navegação ----------
  const navegar = (destino, params) => {
    if (params && params.id_grupo) setIdGrupo(params.id_grupo);
    if (TELAS.includes(destino)) setTela(destino);
  };

  // ---------- dados exibidos ----------
  const grupos = comExemplo ? gruposExemplo : [];
  const grupo = grupos.find((g) => g.id_grupo === idGrupo) || grupos[0] || GRUPO_VAZIO;
  const usuario = comExemplo ? USUARIO_EXEMPLO : null;
  const minhasTarefas = grupos.flatMap((g) => g.tarefas).filter((t) => t.id_usuario === USUARIO_EXEMPLO.id_usuario);

  // ---------- ações da pré-visualização (só na memória) ----------
  const entrar = async () => { setComExemplo(false); setTela('Home'); return { ok: true }; };
  const cadastrar = async () => { setTela('Login'); return { ok: true, mensagem: 'Conta criada.' }; };
  const verExemplo = () => { setComExemplo(true); setTela('Home'); };
  const sair = () => { setComExemplo(false); setTela('Login'); };
  const alternarStatus = comExemplo ? (tarefa) => setGruposExemplo((atual) => alternarStatusExemplo(atual, tarefa)) : undefined;
  const buscarGrupo = comExemplo ? (codigo) => buscarGrupoExemplo(gruposExemplo, codigo) : undefined;

  const telas = {
    Login: <LoginScreen navegar={navegar} aoEntrar={entrar} aoVerExemplo={verExemplo} />,
    Cadastro: <CadastroScreen navegar={navegar} aoCadastrar={cadastrar} />,
    Home: <HomeScreen navegar={navegar} usuario={usuario} grupos={grupos} minhasTarefas={minhasTarefas} />,
    Grupos: <GruposScreen navegar={navegar} grupos={grupos} />,
    CriarGrupo: <CriarGrupoScreen navegar={navegar} />,
    DetalhesGrupo: <DetalhesGrupoScreen navegar={navegar} grupo={grupo} ehAdministrador={comExemplo} aoAlternarStatus={alternarStatus} />,
    Participantes: <ParticipantesScreen navegar={navegar} grupo={comExemplo ? grupo : null} idUsuarioAtual={usuario && usuario.id_usuario} />,
    EntrarGrupo: <EntrarGrupoScreen navegar={navegar} aoBuscarGrupo={buscarGrupo} />,
    MinhasTarefas: <MinhasTarefasScreen navegar={navegar} tarefas={minhasTarefas} aoAlternarStatus={alternarStatus} />,
    Perfil: <PerfilScreen usuario={usuario} totalGrupos={grupos.length} tarefasFeitas={minhasTarefas.filter(estaConcluida).length} aoSair={sair} />,
    FormTarefa: <FormTarefaScreen navegar={navegar} participantes={comExemplo ? grupo.participantes : []} ehAdministrador />,
  };

  return (
    <View style={estilos.raiz}>
      {/* A key reinicia a tela (campos e filtros) ao trocar de tela ou de grupo. */}
      <View style={{ flex: 1 }} key={`${tela}-${comExemplo}-${idGrupo}`}>{telas[tela]}</View>
      {TELAS_SEM_ABAS.includes(tela) ? null : (
        <BarraAbas abaAtiva={ABA_DA_TELA[tela] || 'Grupos'} aoSelecionar={(aba) => setTela(TELA_DA_ABA[aba])} />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: cores.fundo },
});