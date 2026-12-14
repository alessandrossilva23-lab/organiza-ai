import React, { useState } from 'react';
import TelaBase from '../components/TelaBase';
import SeletorChips from '../components/SeletorChips';
import TaskCard from '../components/TaskCard';
import EstadoVazio from '../components/EstadoVazio';
import { espacamento } from '../styles/theme';
import { FILTRO } from '../utils/constantes';
import { filtrarTarefas } from '../utils/resumos';

const OPCOES_FILTRO = [FILTRO.PENDENTES, FILTRO.CONCLUIDAS, FILTRO.TODAS];

// Props: navegar(tela, params)
//        tarefas: tarefas em que o usuário é responsável, de todos os grupos (cada uma com nome_grupo)
//        aoAlternarStatus(tarefa)
export default function TarefasScreen({ navegar, tarefas = [], aoAlternarStatus, aoAtualizar }) {
  const [filtro, setFiltro] = useState(FILTRO.PENDENTES.valor);
  const visiveis = filtrarTarefas(tarefas, filtro);

  return (
    <TelaBase aoAtualizar={aoAtualizar}
      titulo="Minhas tarefas" logo comAbas
      acaoDireita={{ icone: 'calendar-outline', rotulo: 'Calendário', aoPressionar: () => navegar('Calendario') }}
    >
      <SeletorChips opcoes={OPCOES_FILTRO} valor={filtro} aoMudar={setFiltro} estilo={{ marginBottom: espacamento.p }} />

      {visiveis.length === 0 ? (
        <EstadoVazio icone="checkbox-outline"
          titulo={tarefas.length === 0 ? 'Nenhuma tarefa para você' : 'Nada neste filtro'}
          texto={tarefas.length === 0 ? 'Quando alguém te escolher como responsável, a tarefa aparece aqui.' : 'Troque o filtro para ver as outras tarefas.'} />
      ) : (
        visiveis.map((t) => (
          <TaskCard key={t.id_tarefa} tarefa={t} prefixo={t.nome_grupo}
            aoPressionar={() => navegar('DetalhesGrupo', { id_grupo: t.id_grupo })}
            aoAlternarStatus={() => aoAlternarStatus && aoAlternarStatus(t)} />
        ))
      )}
    </TelaBase>
  );
}
