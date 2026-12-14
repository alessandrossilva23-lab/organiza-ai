import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TelaBase from '../components/TelaBase';
import { LogoMarca } from '../components/CabecalhoTela';
import Input from '../components/Input';
import Button from '../components/Button';
import AvisoMensagem from '../components/AvisoMensagem';
import { cores } from '../styles/colors';
import { cartaoBase, espacamento, fonte } from '../styles/theme';
import { avisoCamposInvalidos, avisoErro, avisoSemServico } from '../utils/mensagens';
import { validarEmail, validarSenha, temErro } from '../utils/validacoes';

// Props: navegar(tela) | aoEntrar(email, senha) -> { ok, mensagem }
export default function LoginScreen({ navegar, aoEntrar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function entrar() {
    const novosErros = { email: validarEmail(email), senha: validarSenha(senha) };
    setErros(novosErros);
    if (temErro(novosErros)) return setAviso(avisoCamposInvalidos());
    if (!aoEntrar) return setAviso(avisoSemServico());
    setEnviando(true);
    const resultado = await aoEntrar(email.trim().toLowerCase(), senha);
    setEnviando(false);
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
        <Input rotulo="E-mail" value={email} onChangeText={setEmail} erro={erros.email}
          placeholder="voce@email.com" keyboardType="email-address" autoCapitalize="none" />
        <Input rotulo="Senha" value={senha} onChangeText={setSenha} erro={erros.senha}
          placeholder="Mínimo de 6 caracteres" secureTextEntry />
        <Button titulo={enviando ? 'Entrando...' : 'Entrar'} aoPressionar={entrar} desabilitado={enviando} />
      </View>

      <Button titulo="Ainda não tem conta? Cadastre-se" variante="link" aoPressionar={() => navegar('Cadastro')}
        estiloExtra={{ marginTop: espacamento.m }} />
    </TelaBase>
  );
}

const estilos = StyleSheet.create({
  marca: { alignItems: 'center', marginVertical: espacamento.g },
  nome: { fontSize: 30, fontWeight: '800', color: cores.azulEscuro, marginTop: espacamento.m },
});
