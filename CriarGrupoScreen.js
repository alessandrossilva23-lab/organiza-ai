import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TelaBase from '../components/TelaBase';
import CampoTexto from '../components/CampoTexto';
import SeletorChips from '../components/SeletorChips';
import BotaoPrimario from '../components/BotaoPrimario';
import AvisoMensagem from '../components/AvisoMensagem';
import { cores, cartaoBase, espacamento, fonte, raio } from '../tema';
import { CATEGORIAS, OPCOES_CATEGORIA } from '../services/constantes';
import { gerarCodigoConvite } from '../services/codigoConvite';
import { avisoCamposInvalidos, avisoDoResultado, avisoSemServico } from '../services/mensagens';
import { validarObrigatorio, validarTamanhoMaximo, temErro } from '../services/validacoes';

// Props: navegar(tela)
//        aoCriar({ nome_grupo, categoria, descricao, codigo_convite }) -> { ok, mensagem }
export default function CriarGrupoScreen({ navegar, aoCriar }) {
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [descricao, setDescricao] = useState('');
  const [codigo] = useState(() => gerarCodigoConvite()); // se já existir no banco, o serviço gera outro
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);

  async function criar() {
    const novosErros = {
      nome: validarObrigatorio(nome, 'o nome do grupo') || validarTamanhoMaximo(nome, 30, 'O nome'),
      descricao: validarTamanhoMaximo(descricao, 40, 'A descrição'),
    };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoCriar) return setAviso(avisoSemServico());
    const resultado = await aoCriar({ nome_grupo: nome.trim(), categoria, descricao: descricao.trim(), codigo_convite: codigo });
    setAviso(avisoDoResultado(resultado));
  }

  return (
    <TelaBase titulo="Criar grupo" aoVoltar={() => navegar('Grupos')} comAbas>
      <View style={cartaoBase}>
        <View style={estilos.iconeCaixa}>
          <View style={estilos.icone}><Ionicons name="checkmark-done" size={34} color={cores.azulPrincipal} /></View>
        </View>

        <AvisoMensagem aviso={aviso} />
        <CampoTexto rotulo="Nome do grupo" value={nome} onChangeText={setNome} erro={erros.nome}
          placeholder="Ex.: TCC Mobile" maxLength={30} />

        <Text style={fonte.rotulo}>Categoria</Text>
        <SeletorChips opcoes={OPCOES_CATEGORIA} valor={categoria} aoMudar={setCategoria}
          estilo={{ marginTop: espacamento.p, marginBottom: espacamento.m }} />

        <CampoTexto rotulo="Descrição (opcional)" value={descricao} onChangeText={setDescricao} erro={erros.descricao}
          placeholder="Para que serve o grupo?" maxLength={40} multiline />

        <View style={estilos.codigoLinha}>
          <Text style={estilos.codigoRotulo}>Código do grupo:</Text>
          <Text style={estilos.codigo}>{codigo}</Text>
        </View>
      </View>

      <View style={{ marginTop: espacamento.m }}>
        <BotaoPrimario titulo="Criar grupo agora" aoPressionar={criar} />
        <BotaoPrimario titulo="Cancelar" variante="link" aoPressionar={() => navegar('Grupos')} />
      </View>
    </TelaBase>
  );
}

const estilos = StyleSheet.create({
  iconeCaixa: { alignItems: 'center', marginBottom: espacamento.m },
  icone: {
    width: 72, height: 72, borderRadius: 20, backgroundColor: cores.azulClaro, borderWidth: 2, borderStyle: 'dashed',
    borderColor: cores.azulPrincipal, alignItems: 'center', justifyContent: 'center',
  },
  codigoLinha: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: cores.azulClaro,
    borderRadius: raio.campo, padding: espacamento.m,
  },
  codigoRotulo: { color: cores.azulEscuro, fontWeight: '700' },
  codigo: {
    color: cores.azulEscuro, fontWeight: '800', backgroundColor: cores.branco, paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 10, overflow: 'hidden', letterSpacing: 1,
  },
});
