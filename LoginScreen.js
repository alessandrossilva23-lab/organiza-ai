import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TelaBase from '../components/TelaBase';
import { LogoMarca } from '../components/CabecalhoTela';
import CampoTexto from '../components/CampoTexto';
import BotaoPrimario from '../components/BotaoPrimario';
import AvisoMensagem from '../components/AvisoMensagem';
import { cores, cartaoBase, espacamento, fonte } from '../tema';
import { avisoCamposInvalidos, avisoErro, avisoSemServico } from '../services/mensagens';
import { validarEmail, validarSenha, temErro } from '../services/validacoes';

// Props: navegar(tela)
//        aoEntrar(email, senha) -> { ok, mensagem }   (ligado ao banco nas próximas etapas)
//        aoVerExemplo()  só existe na pré-visualização
export default function LoginScreen({ navegar, aoEntrar, aoVerExemplo }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);

  async function entrar() {
    const novosErros = { email: validarEmail(email), senha: validarSenha(senha) };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoEntrar) return setAviso(avisoSemServico());
    const resultado = await aoEntrar(email.trim().toLowerCase(), senha);
    if (!resultado.ok) setAviso(avisoErro(resultado.mensagem));
  }

  return (
    <TelaBase>
      <View style={estilos.marca}>
        <LogoMarca tamanho={72} />
        <Text style={estilos.nome}>Organiza Aí</Text>
      </View>

      <View style={cartaoBase}>
        <Text style={[fonte.titulo, { marginBottom: espacamento.m }]}>Entrar na conta</Text>
        <AvisoMensagem aviso={aviso} />
        <CampoTexto rotulo="E-mail" value={email} onChangeText={setEmail} erro={erros.email}
          placeholder="voce@email.com" keyboardType="email-address" autoCapitalize="none" />
        <CampoTexto rotulo="Senha" value={senha} onChangeText={setSenha} erro={erros.senha}
          placeholder="Mínimo de 6 caracteres" secureTextEntry />
        <BotaoPrimario titulo="Entrar" aoPressionar={entrar} />
      </View>

      <BotaoPrimario titulo="Ainda não tem conta? Cadastre-se" variante="link" aoPressionar={() => navegar('Cadastro')}
        estiloExtra={{ marginTop: espacamento.m }} />
      {/* Só existe na pré-visualização: mostra o layout com dados fictícios. */}
      {aoVerExemplo ? <BotaoPrimario titulo="Ver o app com dados de exemplo" variante="link" aoPressionar={aoVerExemplo} /> : null}
    </TelaBase>
  );
}

const estilos = StyleSheet.create({
  marca: { alignItems: 'center', marginVertical: espacamento.g },
  nome: { fontSize: 30, fontWeight: '800', color: cores.azulEscuro, marginTop: espacamento.m },
});
