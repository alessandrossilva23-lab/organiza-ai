import React, { useState } from 'react';
import TelaBase from '../components/TelaBase';
import CalendarioMes from '../components/CalendarioMes';
import TituloSecao from '../components/TituloSecao';
import TaskCard from '../components/TaskCard';
import EstadoVazio from '../components/EstadoVazio';
import { hojeTexto, dataParaBR, mudarMes } from '../utils/datas';

// Props: navegar(tela, params) | voltar() | aoAtualizar()
//        tarefas: tarefas em que o usuário é responsável (cada uma com nome_grupo)
//        aoAlternarStatus(tarefa)
export default function CalendarioScreen({ navegar, voltar, tarefas = [], aoAlternarStatus, aoAtualizar }) {
  const hoje = new Date();
  const [mesVisivel, setMesVisivel] = useState({ ano: hoje.getFullYear(), mes: hoje.getMonth() });
  const [selecionado, setSelecionado] = useState(hojeTexto());

  // Agrupa as tarefas pela data de vencimento: { 'AAAA-MM-DD': [tarefas] }
  const tarefasPorDia = {};
  tarefas.filter((t) => t.data_vencimento).forEach((t) => {
    tarefasPorDia[t.data_vencimento] = [...(tarefasPorDia[t.data_vencimento] || []), t];
  });
  const doDia = tarefasPorDia[selecionado] || [];

  return (
    <TelaBase titulo="Calendário" aoVoltar={voltar} aoAtualizar={aoAtualizar} comAbas>
      <CalendarioMes
        ano={mesVisivel.ano} mes={mesVisivel.mes}
        selecionado={selecionado} tarefasPorDia={tarefasPorDia}
        aoSelecionar={setSelecionado}
        aoMudarMes={(diferenca) => setMesVisivel(mudarMes(mesVisivel.ano, mesVisivel.mes, diferenca))}
      />

      <TituloSecao titulo={`Tarefas de ${dataParaBR(selecionado)}`} />
      {doDia.length === 0 ? (
        <EstadoVazio icone="calendar-outline" titulo="Nada neste dia" texto="Nenhuma tarefa sua vence nesta data." />
      ) : (
        doDia.map((t) => (
          <TaskCard key={t.id_tarefa} tarefa={t} prefixo={t.nome_grupo}
            aoPressionar={() => navegar('DetalhesGrupo', { id_grupo: t.id_grupo })}
            aoAlternarStatus={() => aoAlternarStatus && aoAlternarStatus(t)} />
        ))
      )}
    </TelaBase>
  );
}
