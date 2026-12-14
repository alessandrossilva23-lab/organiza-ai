import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TelaBase from '../components/TelaBase';
import CampoCodigo from '../components/CampoCodigo';
import Button from '../components/Button';
import AvisoMensagem from '../components/AvisoMensagem';
import { cores, tons } from '../styles/colors';
import { cartaoBase, espacamento, fonte, raio } from '../styles/theme';
import { codigoCompleto } from '../utils/codigoConvite';
import { plural } from '../utils/resumos';
import { avisoDoResultado, avisoErro, avisoSemServico } from '../utils/mensagens';

// Aparência do resultado da busca: tom da cor e ícone de cada tipo.
const TOM_DA_BUSCA = { ok: 'verde', erro: 'vermelho', info: 'azul' };
const ICONE_DA_BUSCA = { ok: 'checkmark-circle', erro: 'alert-circle', info: 'information-circle' };

// Caixa colorida logo abaixo do código. busca = { tipo: 'ok' | 'erro' | 'info', titulo, texto }
function ResultadoBusca({ busca }) {
  const tom = tons[TOM_DA_BUSCA[busca.tipo]];
  return (
    <View style={[estilos.resultado, { backgroundColor: tom.fundo, borderColor: tom.forte }]}>
      <Ionicons name={ICONE_DA_BUSCA[busca.tipo]} size={26} color={tom.texto} />
      <View style={{ marginLeft: espacamento.m, flex: 1 }}>
        <Text style={{ color: tom.texto, fontSize: 12, fontWeight: '700' }}>{busca.titulo}</Text>
        <Text style={{ color: cores.texto, fontWeight: '800' }}>{busca.texto}</Text>
      </View>
    </View>
  );
}

// Props: voltar()
//        aoBuscarGrupo(codigo) -> { ok, grupo: { nome_grupo, total_participantes } } | { ok: false, titulo?, mensagem }
//        aoEntrar(codigo)      -> { ok, mensagem }  (recusa código inválido e participação repetida)
export default function EntrarGrupoScreen({ voltar, aoBuscarGrupo, aoEntrar }) {
  const [codigo, setCodigo] = useState('');
  const [busca, setBusca] = useState(null);
  const [aviso, setAviso] = useState(null);

  // Procura o grupo assim que o código fica completo (6 caracteres).
  async function consultarGrupo(codigoDigitado) {
    if (!aoBuscarGrupo) {
      return { tipo: 'info', titulo: 'Código completo', texto: 'A busca do grupo será ligada nas próximas etapas.' };
    }
    const resultado = await aoBuscarGrupo(codigoDigitado);
    if (!resultado.ok) return { tipo: 'erro', titulo: resultado.titulo || 'Código não encontrado', texto: resultado.mensagem };
    const { nome_grupo, total_participantes } = resultado.grupo;
    return { tipo: 'ok', titulo: 'Grupo encontrado!', texto: `${nome_grupo} • ${plural(total_participantes, 'pessoa', 'pessoas')}` };
  }

  async function aoDigitar(novoCodigo) {
    setCodigo(novoCodigo);
    setAviso(null);
    setBusca(codigoCompleto(novoCodigo) ? await consultarGrupo(novoCodigo) : null);
  }

  async function entrar() {
    if (!codigoCompleto(codigo)) return setAviso(avisoErro('Digite os 6 caracteres do código.'));
    if (!aoEntrar) return setAviso(avisoSemServico());
    setAviso(avisoDoResultado(await aoEntrar(codigo)));
  }

  return (
    <TelaBase titulo="Entrar com código" aoVoltar={voltar} comAbas>
      <View style={[cartaoBase, { alignItems: 'center' }]}>
        <View style={estilos.icone}><Ionicons name="checkmark-done" size={34} color={cores.azulPrincipal} /></View>
        <Text style={[fonte.subtitulo, { fontSize: 18 }]}>Digite o código do grupo</Text>
        <Text style={[fonte.pequeno, { textAlign: 'center', marginVertical: espacamento.p }]}>
          Peça os 6 caracteres ao criador do grupo para começar a colaborar agora.
        </Text>

        <CampoCodigo codigo={codigo} aoMudar={aoDigitar} />
        {busca ? <ResultadoBusca busca={busca} /> : null}

        <View style={{ alignSelf: 'stretch', marginTop: espacamento.m }}>
          <AvisoMensagem aviso={aviso} />
          <Button titulo="Entrar no grupo" aoPressionar={entrar} desabilitado={busca && busca.tipo === 'erro'} />
        </View>
      </View>

      <View style={estilos.ajuda}>
        <Ionicons name="information-circle" size={26} color={cores.azulPrincipal} />
        <View style={{ flex: 1, marginLeft: espacamento.m }}>
          <Text style={{ color: cores.azulPrincipal, fontWeight: '800' }}>Não tem um código ainda?</Text>
          <Text style={fonte.corpo}>Peça ao organizador em Participantes ou crie seu próprio grupo na aba Grupos.</Text>
        </View>
      </View>
    </TelaBase>
  );
}

const estilos = StyleSheet.create({
  icone: { width: 72, height: 72, borderRadius: 36, backgroundColor: cores.azulClaro, alignItems: 'center', justifyContent: 'center', marginBottom: espacamento.m },
  resultado: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch', borderWidth: 1.5, borderRadius: raio.campo, padding: espacamento.m },
  ajuda: { flexDirection: 'row', backgroundColor: cores.azulClaro, borderRadius: raio.cartao, padding: espacamento.m, marginTop: espacamento.m },
});
