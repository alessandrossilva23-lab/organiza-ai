import React, { useState } from 'react';
import TelaBase from '../components/TelaBase';
import SeletorChips from '../components/SeletorChips';
import CartaoTarefa from '../components/CartaoTarefa';
import EstadoVazio from '../components/EstadoVazio';
import { espacamento } from '../tema';
import { FILTRO } from '../services/constantes';
import { filtrarTarefas } from '../services/resumos';

const OPCOES_FILTRO = [FILTRO.PENDENTES, FILTRO.CONCLUIDAS, FILTRO.TODAS];

// Props: navegar(tela, params)
//        tarefas: tarefas em que o usuário é responsável, de todos os grupos (cada uma com nome_grupo)
//        aoAlternarStatus(tarefa)
export default function MinhasTarefasScreen({ navegar, tarefas = [], aoAlternarStatus }) {
  const [filtro, setFiltro] = useState(FILTRO.PENDENTES.valor);
  const visiveis = filtrarTarefas(tarefas, filtro);

  return (
    <TelaBase titulo="Minhas tarefas" logo comAbas>
      <SeletorChips opcoes={OPCOES_FILTRO} valor={filtro} aoMudar={setFiltro} estilo={{ marginBottom: espacamento.p }} />

      {visiveis.length === 0 ? (
        <EstadoVazio icone="checkbox-outline"
          titulo={tarefas.length === 0 ? 'Nenhuma tarefa para você' : 'Nada neste filtro'}
          texto={tarefas.length === 0 ? 'Quando alguém te escolher como responsável, a tarefa aparece aqui.' : 'Troque o filtro para ver as outras tarefas.'} />
      ) : (
        visiveis.map((t) => (
          <CartaoTarefa key={t.id_tarefa} tarefa={t} prefixo={t.nome_grupo}
            aoPressionar={() => navegar('DetalhesGrupo', { id_grupo: t.id_grupo })}
            aoAlternarStatus={() => aoAlternarStatus && aoAlternarStatus(t)} />
        ))
      )}
    </TelaBase>
  );
}
