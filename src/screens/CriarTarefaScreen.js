import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import TelaBase from '../components/TelaBase';
import Input from '../components/Input';
import SeletorChips from '../components/SeletorChips';
import Button from '../components/Button';
import AvisoMensagem from '../components/AvisoMensagem';
import { cartaoBase, espacamento, fonte } from '../styles/theme';
import { avisoCamposInvalidos, avisoDoResultado, avisoSemServico } from '../utils/mensagens';
import { validarObrigatorio, validarTamanhoMaximo, validarDataOpcional, temErro } from '../utils/validacoes';

// Criar ou editar tarefa.
// Props: voltar()
//        tarefa: preenchida só ao editar
//        participantes: candidatos a responsável (só quem está no grupo)
//        aoSalvar({ titulo, descricao, data_vencimento, id_usuario }) -> { ok, mensagem }
//        aoExcluir() | ehAdministrador (só administrador exclui)
export default function CriarTarefaScreen({ voltar, tarefa, participantes = [], aoSalvar, aoExcluir, ehAdministrador = false }) {
  const editando = !!tarefa;
  const [titulo, setTitulo] = useState(tarefa ? tarefa.titulo : '');
  const [descricao, setDescricao] = useState(tarefa ? tarefa.descricao || '' : '');
  const [vencimento, setVencimento] = useState(tarefa ? tarefa.data_vencimento || '' : '');
  const [idResponsavel, setIdResponsavel] = useState(tarefa ? tarefa.id_usuario : null);
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(false);

  // "Sem responsável" (valor null) + um chip por participante do grupo.
  const opcoesResponsavel = [
    { valor: null, rotulo: 'Sem responsável' },
    ...participantes.map((p) => ({ valor: p.id_usuario, rotulo: p.nome })),
  ];

  async function salvar() {
    const novosErros = {
      titulo: validarObrigatorio(titulo, 'o título') || validarTamanhoMaximo(titulo, 30, 'O título'),
      descricao: validarTamanhoMaximo(descricao, 40, 'A descrição'),
      vencimento: validarDataOpcional(vencimento),
    };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoSalvar) return setAviso(avisoSemServico());
    setEnviando(true);
    const resultado = await aoSalvar({
      titulo: titulo.trim(), descricao: descricao.trim(),
      data_vencimento: vencimento.trim() || null, id_usuario: idResponsavel,
    });
    setEnviando(false);
    setAviso(avisoDoResultado(resultado));
  }

  function confirmarExclusao() {
    Alert.alert('Excluir tarefa', 'Essa ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => (aoExcluir ? aoExcluir() : setAviso(avisoSemServico())) },
    ]);
  }

  return (
    <TelaBase titulo={editando ? 'Editar tarefa' : 'Nova tarefa'} aoVoltar={voltar}>
      <View style={cartaoBase}>
        <AvisoMensagem aviso={aviso} />
        <Input rotulo="Título" value={titulo} onChangeText={setTitulo} erro={erros.titulo} placeholder="O que precisa ser feito?" maxLength={30} />
        <Input rotulo="Descrição (opcional)" value={descricao} onChangeText={setDescricao} erro={erros.descricao} maxLength={40} multiline />
        <Input rotulo="Vencimento (opcional)" value={vencimento} onChangeText={setVencimento} erro={erros.vencimento}
          placeholder="AAAA-MM-DD" keyboardType="numbers-and-punctuation" maxLength={10} />

        <Text style={fonte.rotulo}>Responsável</Text>
        <SeletorChips opcoes={opcoesResponsavel} valor={idResponsavel} aoMudar={setIdResponsavel} estilo={{ marginTop: espacamento.p }} />
      </View>

      <View style={{ marginTop: espacamento.m }}>
        <Button titulo={editando ? 'Salvar alterações' : 'Criar tarefa'} aoPressionar={salvar} desabilitado={enviando} />
        {editando && ehAdministrador ? <Button titulo="Excluir tarefa" variante="perigo" icone="trash-outline" aoPressionar={confirmarExclusao} /> : null}
        <Button titulo="Cancelar" variante="link" aoPressionar={voltar} />
      </View>
    </TelaBase>
  );
}
