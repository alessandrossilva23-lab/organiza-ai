import React, { useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import CartaoConvite from './CartaoConvite';
import CampoTexto from './CampoTexto';
import SeletorChips from './SeletorChips';
import BotaoPrimario from './BotaoPrimario';
import AvisoMensagem from './AvisoMensagem';
import { cartaoBase, espacamento, fonte } from '../tema';
import { CATEGORIAS, OPCOES_CATEGORIA } from '../services/constantes';
import { avisoCamposInvalidos, avisoDoResultado, avisoSemServico } from '../services/mensagens';
import { validarObrigatorio, validarTamanhoMaximo, temErro } from '../services/validacoes';

// Seção "Sobre o grupo": dados, código de convite, editar (só administrador) e sair.
// aoSalvarEdicao({ nome_grupo, descricao, categoria }) -> { ok, mensagem } | aoSairDoGrupo()
export default function SobreGrupo({ grupo, ehAdministrador, aoSalvarEdicao, aoSairDoGrupo }) {
  const [editando, setEditando] = useState(false);
  const [nome, setNome] = useState(grupo.nome_grupo);
  const [descricao, setDescricao] = useState(grupo.descricao || '');
  const [categoria, setCategoria] = useState(grupo.categoria || CATEGORIAS[0]);
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);

  async function salvar() {
    const novosErros = {
      nome: validarObrigatorio(nome, 'o nome do grupo') || validarTamanhoMaximo(nome, 30, 'O nome'),
      descricao: validarTamanhoMaximo(descricao, 40, 'A descrição'),
    };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoSalvarEdicao) return setAviso(avisoSemServico());
    const resultado = await aoSalvarEdicao({ nome_grupo: nome.trim(), descricao: descricao.trim(), categoria });
    setAviso(avisoDoResultado(resultado));
    if (resultado.ok) setEditando(false);
  }

  function confirmarSaida() {
    Alert.alert('Sair do grupo', `Você deixará de participar de "${grupo.nome_grupo}".`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => (aoSairDoGrupo ? aoSairDoGrupo() : setAviso(avisoSemServico())) },
    ]);
  }

  return (
    <View>
      <Text style={estilos.titulo}>Sobre o grupo</Text>
      <AvisoMensagem aviso={aviso} />
      <CartaoConvite codigo={grupo.codigo_convite} />

      <View style={cartaoBase}>
        {editando ? (
          <View>
            <CampoTexto rotulo="Nome do grupo" value={nome} onChangeText={setNome} erro={erros.nome} maxLength={30} />
            <Text style={fonte.rotulo}>Categoria</Text>
            <SeletorChips opcoes={OPCOES_CATEGORIA} valor={categoria} aoMudar={setCategoria}
              estilo={{ marginTop: espacamento.p, marginBottom: espacamento.p }} />
            <CampoTexto rotulo="Descrição" value={descricao} onChangeText={setDescricao} erro={erros.descricao} maxLength={40} multiline />
            <BotaoPrimario titulo="Salvar alterações" aoPressionar={salvar} />
            <BotaoPrimario titulo="Cancelar" variante="link" aoPressionar={() => setEditando(false)} />
          </View>
        ) : (
          <View>
            <Text style={fonte.rotulo}>Descrição</Text>
            <Text style={[fonte.corpo, { marginBottom: espacamento.p }]}>{grupo.descricao || 'Sem descrição.'}</Text>
            <Text style={fonte.rotulo}>Categoria</Text>
            <Text style={[fonte.corpo, { marginBottom: espacamento.p }]}>{grupo.categoria || '—'}</Text>
            <Text style={fonte.rotulo}>Criado por</Text>
            <Text style={[fonte.corpo, { marginBottom: espacamento.m }]}>
              {grupo.nome_criador || '—'}{grupo.data_criacao ? ` em ${grupo.data_criacao}` : ''}
            </Text>
            {ehAdministrador ? <BotaoPrimario titulo="Editar grupo" variante="secundario" icone="create-outline" aoPressionar={() => setEditando(true)} /> : null}
            <BotaoPrimario titulo="Sair do grupo" variante="perigo" icone="log-out-outline" aoPressionar={confirmarSaida} />
          </View>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  titulo: { ...fonte.titulo, fontSize: 18, marginVertical: espacamento.m },
});
