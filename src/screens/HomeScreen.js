import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TelaBase from '../components/TelaBase';
import Degrade from '../components/Degrade';
import AtalhosGrupo from '../components/AtalhosGrupo';
import TituloSecao from '../components/TituloSecao';
import LinkTexto from '../components/LinkTexto';
import GroupCard from '../components/GroupCard';
import { cores } from '../styles/colors';
import { espacamento, raio } from '../styles/theme';
import { plural, estaConcluida } from '../utils/resumos';

// Props: navegar(tela, params) | usuario { nome }
//        grupos: grupos do usuário (cada um com participantes e tarefas)
//        minhasTarefas: tarefas em que o usuário é responsável
export default function HomeScreen({ navegar, usuario, grupos = [], minhasTarefas = [], aoAtualizar }) {
  const primeiroNome = usuario && usuario.nome ? usuario.nome.split(' ')[0] : 'visitante';
  const pendentes = minhasTarefas.filter((t) => !estaConcluida(t)).length;

  return (
    <TelaBase aoAtualizar={aoAtualizar}
      titulo="Organiza Aí" logo comAbas
      acaoDireita={{ icone: 'notifications-outline', rotulo: 'Notificações', aoPressionar: () => navegar('Notificacoes') }}
    >
      <Degrade style={estilos.destaque}>
        <Text style={estilos.ola}>Olá, {primeiroNome} 👋</Text>
        <Text style={estilos.frase}>
          {pendentes === 0 ? 'Nenhuma tarefa pendente para você agora.' : `Você tem ${plural(pendentes, 'tarefa pendente', 'tarefas pendentes')}.`}
        </Text>
        <View style={estilos.fichas}>
          <Text style={estilos.ficha}>{plural(grupos.length, 'grupo', 'grupos')}</Text>
          <Text style={estilos.ficha}>{plural(minhasTarefas.length, 'tarefa sua', 'tarefas suas')}</Text>
        </View>
      </Degrade>

      <AtalhosGrupo navegar={navegar} />

      {grupos.length > 0 ? (
        <View style={{ marginTop: espacamento.m }}>
          <TituloSecao titulo="Seus grupos" direita={<LinkTexto texto="Ver todos ›" aoPressionar={() => navegar('Grupos')} />} />
          {grupos.slice(0, 2).map((g) => (
            <GroupCard key={g.id_grupo} grupo={g} aoPressionar={() => navegar('DetalhesGrupo', { id_grupo: g.id_grupo })} />
          ))}
        </View>
      ) : null}
    </TelaBase>
  );
}

const estilos = StyleSheet.create({
  destaque: { borderRadius: raio.cartao, padding: espacamento.g, marginBottom: espacamento.m },
  ola: { color: cores.branco, fontSize: 24, fontWeight: '800' },
  frase: { color: cores.azulClaro, fontSize: 15, marginTop: espacamento.p },
  fichas: { flexDirection: 'row', marginTop: espacamento.m },
  ficha: {
    color: cores.branco, fontWeight: '700', fontSize: 13, backgroundColor: cores.brancoVidro,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: raio.pilula, overflow: 'hidden', marginRight: espacamento.p,
  },
});
