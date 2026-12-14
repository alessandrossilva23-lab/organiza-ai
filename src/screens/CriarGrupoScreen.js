import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TelaBase from '../components/TelaBase';
import Input from '../components/Input';
import SeletorChips from '../components/SeletorChips';
import Button from '../components/Button';
import AvisoMensagem from '../components/AvisoMensagem';
import { cores } from '../styles/colors';
import { cartaoBase, espacamento, fonte, raio } from '../styles/theme';
import { CATEGORIAS, OPCOES_CATEGORIA } from '../utils/constantes';
import { gerarCodigoConvite } from '../utils/codigoConvite';
import { avisoCamposInvalidos, avisoDoResultado, avisoSemServico } from '../utils/mensagens';
import { validarObrigatorio, validarTamanhoMaximo, temErro } from '../utils/validacoes';

// Props: voltar()
//        aoCriar({ nome_grupo, categoria, descricao, codigo_convite }) -> { ok, mensagem }
export default function CriarGrupoScreen({ voltar, aoCriar }) {
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [descricao, setDescricao] = useState('');
  const [codigo] = useState(() => gerarCodigoConvite()); // se já existir no banco, o serviço gera outro
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function criar() {
    const novosErros = {
      nome: validarObrigatorio(nome, 'o nome do grupo') || validarTamanhoMaximo(nome, 30, 'O nome'),
      descricao: validarTamanhoMaximo(descricao, 40, 'A descrição'),
    };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoCriar) return setAviso(avisoSemServico());
    setEnviando(true);
    const resultado = await aoCriar({ nome_grupo: nome.trim(), categoria, descricao: descricao.trim(), codigo_convite: codigo });
    setEnviando(false);
    setAviso(avisoDoResultado(resultado));
  }

  return (
    <TelaBase titulo="Criar grupo" aoVoltar={voltar} comAbas>
      <View style={cartaoBase}>
        <View style={estilos.iconeCaixa}>
          <View style={estilos.icone}><Ionicons name="checkmark-done" size={34} color={cores.azulPrincipal} /></View>
        </View>

        <AvisoMensagem aviso={aviso} />
        <Input rotulo="Nome do grupo" value={nome} onChangeText={setNome} erro={erros.nome}
          placeholder="Ex.: TCC Mobile" maxLength={30} />

        <Text style={fonte.rotulo}>Categoria</Text>
        <SeletorChips opcoes={OPCOES_CATEGORIA} valor={categoria} aoMudar={setCategoria}
          estilo={{ marginTop: espacamento.p, marginBottom: espacamento.m }} />

        <Input rotulo="Descrição (opcional)" value={descricao} onChangeText={setDescricao} erro={erros.descricao}
          placeholder="Para que serve o grupo?" maxLength={40} multiline />

        <View style={estilos.codigoLinha}>
          <Text style={estilos.codigoRotulo}>Código do grupo:</Text>
          <Text style={estilos.codigo}>{codigo}</Text>
        </View>
      </View>

      <View style={{ marginTop: espacamento.m }}>
        <Button titulo={enviando ? 'Criando...' : 'Criar grupo agora'} aoPressionar={criar} desabilitado={enviando} />
        <Button titulo="Cancelar" variante="link" aoPressionar={voltar} />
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
