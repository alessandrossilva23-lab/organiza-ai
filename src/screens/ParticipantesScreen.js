import React, { useState } from 'react';
import TelaBase from '../components/TelaBase';
import CartaoConvite from '../components/CartaoConvite';
import CampoBusca from '../components/CampoBusca';
import TituloSecao from '../components/TituloSecao';
import LinkTexto from '../components/LinkTexto';
import ItemParticipante from '../components/ItemParticipante';
import EstadoVazio from '../components/EstadoVazio';
import Button from '../components/Button';
import { espacamento } from '../styles/theme';
import { compartilharConvite } from '../utils/codigoConvite';

// Props: voltar() | aoAtualizar()
//        grupo: { codigo_convite, participantes: [{ id_usuario, nome, papel }], tarefas: [] }
//        idUsuarioAtual: marca "(Você)" na lista
export default function ParticipantesScreen({ voltar, grupo, idUsuarioAtual, aoAtualizar }) {
  const [busca, setBusca] = useState('');
  const participantes = (grupo && grupo.participantes) || [];
  const tarefas = (grupo && grupo.tarefas) || [];
  const termo = busca.trim().toLowerCase();
  const visiveis = participantes.filter((p) => !termo || p.nome.toLowerCase().includes(termo));

  return (
    <TelaBase titulo="Participantes" aoVoltar={voltar} aoAtualizar={aoAtualizar} comAbas>
      {grupo ? <CartaoConvite codigo={grupo.codigo_convite} /> : null}
      <CampoBusca valor={busca} aoMudar={setBusca} placeholder="Buscar participante..." />

      <TituloSecao
        titulo={`Membros ativos (${participantes.length})`}
        direita={grupo ? <LinkTexto texto="+ Convidar" aoPressionar={() => compartilharConvite(grupo)} /> : null}
      />

      {visiveis.length === 0 ? (
        <EstadoVazio icone="person-outline" titulo="Nenhum participante encontrado" texto="Compartilhe o código de convite para chamar pessoas." />
      ) : (
        visiveis.map((p) => (
          <ItemParticipante key={p.id_usuario} participante={p} ehVoce={p.id_usuario === idUsuarioAtual}
            tarefas={tarefas.filter((t) => t.id_usuario === p.id_usuario)} />
        ))
      )}

      {grupo ? <Button titulo="Compartilhar convite" aoPressionar={() => compartilharConvite(grupo)}
        estiloExtra={{ marginTop: espacamento.m }} /> : null}
    </TelaBase>
  );
}
