import React, { useState } from 'react';
import { View, Text } from 'react-native';
import TelaBase from '../components/TelaBase';
import CampoTexto from '../components/CampoTexto';
import BotaoPrimario from '../components/BotaoPrimario';
import AvisoMensagem from '../components/AvisoMensagem';
import { cartaoBase, espacamento, fonte } from '../tema';
import { avisoCamposInvalidos, avisoDoResultado, avisoSemServico } from '../services/mensagens';
import { validarObrigatorio, validarEmail, validarSenha, validarTamanhoMaximo, temErro } from '../services/validacoes';

// Props: navegar(tela) | aoCadastrar(nome, email, senha) -> { ok, mensagem }
export default function CadastroScreen({ navegar, aoCadastrar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);

  async function cadastrar() {
    const novosErros = {
      nome: validarObrigatorio(nome, 'o nome') || validarTamanhoMaximo(nome, 80, 'O nome'),
      email: validarEmail(email) || validarTamanhoMaximo(email, 100, 'O e-mail'),
      senha: validarSenha(senha),
    };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoCadastrar) return setAviso(avisoSemServico());
    const resultado = await aoCadastrar(nome.trim(), email.trim().toLowerCase(), senha);
    setAviso(avisoDoResultado(resultado));
  }

  return (
    <TelaBase titulo="Criar conta" aoVoltar={() => navegar('Login')}>
      <View style={cartaoBase}>
        <Text style={[fonte.corpo, { marginBottom: espacamento.m }]}>Leva menos de um minuto.</Text>
        <AvisoMensagem aviso={aviso} />
        <CampoTexto rotulo="Nome" value={nome} onChangeText={setNome} erro={erros.nome} placeholder="Seu nome" />
        <CampoTexto rotulo="E-mail" value={email} onChangeText={setEmail} erro={erros.email}
          placeholder="voce@email.com" keyboardType="email-address" autoCapitalize="none" />
        <CampoTexto rotulo="Senha" value={senha} onChangeText={setSenha} erro={erros.senha}
          placeholder="Mínimo de 6 caracteres" secureTextEntry />
        <BotaoPrimario titulo="Criar conta" aoPressionar={cadastrar} />
      </View>
    </TelaBase>
  );
}
