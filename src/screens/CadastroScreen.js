import React, { useState } from 'react';
import { View, Text } from 'react-native';
import TelaBase from '../components/TelaBase';
import Input from '../components/Input';
import Button from '../components/Button';
import AvisoMensagem from '../components/AvisoMensagem';
import { cartaoBase, espacamento, fonte } from '../styles/theme';
import { avisoCamposInvalidos, avisoDoResultado, avisoSemServico } from '../utils/mensagens';
import { validarObrigatorio, validarEmail, validarSenha, validarTamanhoMaximo, temErro } from '../utils/validacoes';

// Props: voltar() | aoCadastrar(nome, email, senha) -> { ok, mensagem }
export default function CadastroScreen({ voltar, aoCadastrar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function cadastrar() {
    const novosErros = {
      nome: validarObrigatorio(nome, 'o nome') || validarTamanhoMaximo(nome, 80, 'O nome'),
      email: validarEmail(email) || validarTamanhoMaximo(email, 100, 'O e-mail'),
      senha: validarSenha(senha),
    };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoCadastrar) return setAviso(avisoSemServico());
    setEnviando(true);
    const resultado = await aoCadastrar(nome.trim(), email.trim().toLowerCase(), senha);
    setEnviando(false);
    setAviso(avisoDoResultado(resultado));
  }

  return (
    <TelaBase titulo="Criar conta" aoVoltar={voltar}>
      <View style={cartaoBase}>
        <Text style={[fonte.corpo, { marginBottom: espacamento.m }]}>Leva menos de um minuto.</Text>
        <AvisoMensagem aviso={aviso} />
        <Input rotulo="Nome" value={nome} onChangeText={setNome} erro={erros.nome} placeholder="Seu nome" />
        <Input rotulo="E-mail" value={email} onChangeText={setEmail} erro={erros.email}
          placeholder="voce@email.com" keyboardType="email-address" autoCapitalize="none" />
        <Input rotulo="Senha" value={senha} onChangeText={setSenha} erro={erros.senha}
          placeholder="Mínimo de 6 caracteres" secureTextEntry />
        <Button titulo={enviando ? 'Criando...' : 'Criar conta'} aoPressionar={cadastrar} desabilitado={enviando} />
      </View>
    </TelaBase>
  );
}
