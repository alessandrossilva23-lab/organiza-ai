// =====================================================================
// NAVEGAÇÃO do app (React Navigation)
//
//   Sem login  -> PilhaLogin: Login, Cadastro
//   Com login  -> AbasDoApp (barra inferior com 4 abas), cada aba com sua pilha:
//       Início  : Home, Notificacoes
//       Grupos  : Grupos
//       Tarefas : Tarefas, Calendario
//       Perfil  : Perfil
//     As abas Início, Grupos e Tarefas também abrem as telas de grupo
//     (CriarGrupo, EntrarGrupo, DetalhesGrupo, Participantes, CriarTarefa).
//
// As telas (screens/) não conhecem a navegação nem o banco: aqui, cada
// "Rota" pega os dados nos contextos e entrega tudo pronto por props.
// =====================================================================
import React, { useRef } from 'react';
import { Alert } from 'react-native';
import { NavigationContainer, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSessao } from '../contexts/SessaoContext';
import { useDados } from '../contexts/DadosContext';
import { ehAdministrador, estaConcluida } from '../utils/resumos';
import BarraAbas from '../components/BarraAbas';
import TelaCarregando from '../components/TelaCarregando';
import TelaErro from '../components/TelaErro';

import LoginScreen from '../screens/LoginScreen';
import CadastroScreen from '../screens/CadastroScreen';
import HomeScreen from '../screens/HomeScreen';
import NotificacoesScreen from '../screens/NotificacoesScreen';
import GruposScreen from '../screens/GruposScreen';
import CriarGrupoScreen from '../screens/CriarGrupoScreen';
import EntrarGrupoScreen from '../screens/EntrarGrupoScreen';
import DetalhesGrupoScreen from '../screens/DetalhesGrupoScreen';
import ParticipantesScreen from '../screens/ParticipantesScreen';
import CriarTarefaScreen from '../screens/CriarTarefaScreen';
import TarefasScreen from '../screens/TarefasScreen';
import CalendarioScreen from '../screens/CalendarioScreen';
import PerfilScreen from '../screens/PerfilScreen';

const Pilha = createNativeStackNavigator();
const Abas = createBottomTabNavigator();
const SEM_CABECALHO = { headerShown: false }; // cada tela desenha o próprio cabeçalho

// Telas que, quando chamadas pelo nome, trocam de aba em vez de abrir por cima.
const ABA_DA_TELA = { Home: 'AbaInicio', Grupos: 'AbaGrupos', Tarefas: 'AbaTarefas', Perfil: 'AbaPerfil' };

// ---------------------------------------------------------------------
// Ferramentas usadas pelas rotas
// ---------------------------------------------------------------------

// Entrega às telas as funções navegar(tela, params) e voltar().
// Ao abrir uma tela de dentro de um grupo, o id_grupo atual vai junto automaticamente.
function criarNavegacao(navigation, route) {
  const idGrupoAtual = route.params ? route.params.id_grupo : undefined;
  return {
    navegar: (tela, params) => {
      if (ABA_DA_TELA[tela]) return navigation.navigate(ABA_DA_TELA[tela]);
      return navigation.navigate(tela, { id_grupo: idGrupoAtual, ...params });
    },
    voltar: () => navigation.goBack(),
  };
}

// Mostra "carregando" ou erro enquanto os grupos ainda não chegaram.
function ComDados({ children }) {
  const { carregando, erro, grupos, recarregar } = useDados();
  if (carregando && grupos.length === 0) return <TelaCarregando />;
  if (erro && grupos.length === 0) return <TelaErro mensagem={erro} aoTentarDeNovo={recarregar} />;
  return children;
}

// O grupo da rota atual (route.params.id_grupo). Guarda o último encontrado para a tela
// não "piscar" um erro no instante em que o usuário sai do grupo.
function usarGrupo(route) {
  const { usuario } = useSessao();
  const { grupos } = useDados();
  const ultimo = useRef(null);
  const idGrupo = route.params ? route.params.id_grupo : undefined;
  const encontrado = grupos.find((g) => g.id_grupo === idGrupo);
  if (encontrado) ultimo.current = encontrado;
  return { grupo: encontrado || ultimo.current, usuario };
}

// Marcar/desmarcar tarefa, avisando se o banco recusar.
function usarAlternarStatus() {
  const { alternarStatus } = useDados();
  return async (tarefa) => {
    const resultado = await alternarStatus(tarefa);
    if (!resultado.ok) Alert.alert('Não foi possível atualizar a tarefa', resultado.mensagem);
  };
}

const telaGrupoNaoEncontrada = (voltar) => (
  <TelaErro mensagem="Grupo não encontrado ou você não participa mais dele." aoTentarDeNovo={voltar} textoBotao="Voltar" />
);

// ---------------------------------------------------------------------
// Rotas de login
// ---------------------------------------------------------------------

function LoginRota({ navigation, route }) {
  const { entrar } = useSessao();
  const { navegar } = criarNavegacao(navigation, route);
  return <LoginScreen navegar={navegar} aoEntrar={entrar} />;
}

function CadastroRota({ navigation, route }) {
  const { cadastrar } = useSessao();
  const { voltar } = criarNavegacao(navigation, route);
  return <CadastroScreen voltar={voltar} aoCadastrar={cadastrar} />;
}

// ---------------------------------------------------------------------
// Rotas do app
// ---------------------------------------------------------------------

function HomeRota({ navigation, route }) {
  const { usuario } = useSessao();
  const { grupos, minhasTarefas, recarregar } = useDados();
  return (
    <ComDados>
      <HomeScreen {...criarNavegacao(navigation, route)} usuario={usuario} grupos={grupos}
        minhasTarefas={minhasTarefas} aoAtualizar={recarregar} />
    </ComDados>
  );
}

function NotificacoesRota({ navigation, route }) {
  const { avisos, recarregar } = useDados();
  return (
    <ComDados>
      <NotificacoesScreen {...criarNavegacao(navigation, route)} avisos={avisos} aoAtualizar={recarregar} />
    </ComDados>
  );
}

function GruposRota({ navigation, route }) {
  const { grupos, recarregar } = useDados();
  return (
    <ComDados>
      <GruposScreen {...criarNavegacao(navigation, route)} grupos={grupos} aoAtualizar={recarregar} />
    </ComDados>
  );
}

function CriarGrupoRota({ navigation, route }) {
  const { criarGrupo } = useDados();
  const { voltar } = criarNavegacao(navigation, route);

  async function aoCriar(dados) {
    const resultado = await criarGrupo(dados);
    // Deu certo: troca o formulário pelos detalhes do grupo novo.
    if (resultado.ok) navigation.replace('DetalhesGrupo', { id_grupo: resultado.dados.id_grupo });
    return resultado;
  }
  return <CriarGrupoScreen voltar={voltar} aoCriar={aoCriar} />;
}

function EntrarGrupoRota({ navigation, route }) {
  const { buscarGrupoPorCodigo, entrarNoGrupo } = useDados();
  const { voltar } = criarNavegacao(navigation, route);

  async function aoEntrar(codigo) {
    const resultado = await entrarNoGrupo(codigo);
    if (resultado.ok) navigation.replace('DetalhesGrupo', { id_grupo: resultado.dados.id_grupo });
    return resultado;
  }
  return <EntrarGrupoScreen voltar={voltar} aoBuscarGrupo={buscarGrupoPorCodigo} aoEntrar={aoEntrar} />;
}

function DetalhesGrupoRota({ navigation, route }) {
  const { grupo, usuario } = usarGrupo(route);
  const { editarGrupo, sairDoGrupo, recarregar } = useDados();
  const alternarStatus = usarAlternarStatus();
  const nav = criarNavegacao(navigation, route);

  if (!grupo) return telaGrupoNaoEncontrada(nav.voltar);

  async function aoSairDoGrupo() {
    const resultado = await sairDoGrupo(grupo.id_grupo);
    if (resultado.ok) navigation.popToTop();
    else Alert.alert('Não foi possível sair do grupo', resultado.mensagem);
  }

  return (
    <DetalhesGrupoScreen {...nav} grupo={grupo} ehAdministrador={ehAdministrador(grupo, usuario.id_usuario)}
      aoAlternarStatus={alternarStatus} aoSalvarEdicao={(dados) => editarGrupo(grupo.id_grupo, dados)}
      aoSairDoGrupo={aoSairDoGrupo} aoAtualizar={recarregar} />
  );
}

function ParticipantesRota({ navigation, route }) {
  const { grupo, usuario } = usarGrupo(route);
  const { recarregar } = useDados();
  const nav = criarNavegacao(navigation, route);

  if (!grupo) return telaGrupoNaoEncontrada(nav.voltar);
  return <ParticipantesScreen voltar={nav.voltar} grupo={grupo} idUsuarioAtual={usuario.id_usuario} aoAtualizar={recarregar} />;
}

function CriarTarefaRota({ navigation, route }) {
  const { grupo, usuario } = usarGrupo(route);
  const { criarTarefa, editarTarefa, excluirTarefa } = useDados();
  const nav = criarNavegacao(navigation, route);

  if (!grupo) return telaGrupoNaoEncontrada(nav.voltar);

  // Com id_tarefa na rota a tela edita; sem ele, cria.
  const idTarefa = route.params ? route.params.id_tarefa : undefined;
  const tarefa = idTarefa ? grupo.tarefas.find((t) => t.id_tarefa === idTarefa) : undefined;

  async function aoSalvar(dados) {
    const resultado = tarefa ? await editarTarefa(tarefa.id_tarefa, dados) : await criarTarefa(grupo.id_grupo, dados);
    if (resultado.ok) navigation.goBack();
    return resultado;
  }

  async function aoExcluir() {
    const resultado = await excluirTarefa(tarefa.id_tarefa);
    if (resultado.ok) navigation.goBack();
    else Alert.alert('Não foi possível excluir', resultado.mensagem);
  }

  return (
    <CriarTarefaScreen voltar={nav.voltar} tarefa={tarefa} participantes={grupo.participantes}
      ehAdministrador={ehAdministrador(grupo, usuario.id_usuario)} aoSalvar={aoSalvar} aoExcluir={aoExcluir} />
  );
}

function TarefasRota({ navigation, route }) {
  const { minhasTarefas, recarregar } = useDados();
  const alternarStatus = usarAlternarStatus();
  return (
    <ComDados>
      <TarefasScreen {...criarNavegacao(navigation, route)} tarefas={minhasTarefas}
        aoAlternarStatus={alternarStatus} aoAtualizar={recarregar} />
    </ComDados>
  );
}

function CalendarioRota({ navigation, route }) {
  const { minhasTarefas, recarregar } = useDados();
  const alternarStatus = usarAlternarStatus();
  return (
    <ComDados>
      <CalendarioScreen {...criarNavegacao(navigation, route)} tarefas={minhasTarefas}
        aoAlternarStatus={alternarStatus} aoAtualizar={recarregar} />
    </ComDados>
  );
}

function PerfilRota() {
  const { usuario, sair } = useSessao();
  const { grupos, minhasTarefas } = useDados();
  return (
    <PerfilScreen usuario={usuario} totalGrupos={grupos.length}
      tarefasFeitas={minhasTarefas.filter(estaConcluida).length} aoSair={sair} />
  );
}

// ---------------------------------------------------------------------
// Navegadores
// ---------------------------------------------------------------------

// Telas de grupo, disponíveis a partir das abas Início, Grupos e Tarefas.
function telasDeGrupo() {
  return (
    <>
      <Pilha.Screen name="CriarGrupo" component={CriarGrupoRota} />
      <Pilha.Screen name="EntrarGrupo" component={EntrarGrupoRota} />
      <Pilha.Screen name="DetalhesGrupo" component={DetalhesGrupoRota} />
      <Pilha.Screen name="Participantes" component={ParticipantesRota} />
      <Pilha.Screen name="CriarTarefa" component={CriarTarefaRota} />
    </>
  );
}

function PilhaInicio() {
  return (
    <Pilha.Navigator screenOptions={SEM_CABECALHO}>
      <Pilha.Screen name="Home" component={HomeRota} />
      <Pilha.Screen name="Notificacoes" component={NotificacoesRota} />
      {telasDeGrupo()}
    </Pilha.Navigator>
  );
}

function PilhaGrupos() {
  return (
    <Pilha.Navigator screenOptions={SEM_CABECALHO}>
      <Pilha.Screen name="Grupos" component={GruposRota} />
      {telasDeGrupo()}
    </Pilha.Navigator>
  );
}

function PilhaTarefas() {
  return (
    <Pilha.Navigator screenOptions={SEM_CABECALHO}>
      <Pilha.Screen name="Tarefas" component={TarefasRota} />
      <Pilha.Screen name="Calendario" component={CalendarioRota} />
      {telasDeGrupo()}
    </Pilha.Navigator>
  );
}

function PilhaLogin() {
  return (
    <Pilha.Navigator screenOptions={SEM_CABECALHO}>
      <Pilha.Screen name="Login" component={LoginRota} />
      <Pilha.Screen name="Cadastro" component={CadastroRota} />
    </Pilha.Navigator>
  );
}

// Barra inferior: usa o nosso componente BarraAbas. Some na tela de criar/editar tarefa.
function BarraDeAbas({ state, navigation }) {
  const abaAtual = state.routes[state.index];
  if (getFocusedRouteNameFromRoute(abaAtual) === 'CriarTarefa') return null;

  function aoSelecionar(chave) {
    const aba = state.routes.find((r) => r.name === `Aba${chave}`);
    // Avisa a aba que foi tocada (tocar de novo na aba ativa volta ao início dela).
    const evento = navigation.emit({ type: 'tabPress', target: aba.key, canPreventDefault: true });
    if (aba.name !== abaAtual.name && !evento.defaultPrevented) navigation.navigate(aba.name);
  }

  return <BarraAbas abaAtiva={abaAtual.name.replace('Aba', '')} aoSelecionar={aoSelecionar} />;
}

function AbasDoApp() {
  return (
    <Abas.Navigator screenOptions={SEM_CABECALHO} tabBar={(props) => <BarraDeAbas {...props} />}>
      <Abas.Screen name="AbaInicio" component={PilhaInicio} />
      <Abas.Screen name="AbaGrupos" component={PilhaGrupos} />
      <Abas.Screen name="AbaTarefas" component={PilhaTarefas} />
      <Abas.Screen name="AbaPerfil" component={PerfilRota} />
    </Abas.Navigator>
  );
}

// Só quem está logado vê as abas; os demais veem Login e Cadastro.
function Raiz() {
  const { usuario, carregando } = useSessao();
  if (carregando) return <TelaCarregando />;
  return usuario ? <AbasDoApp /> : <PilhaLogin />;
}

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Raiz />
    </NavigationContainer>
  );
}
