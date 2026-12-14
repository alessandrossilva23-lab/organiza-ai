# Organiza Aí

App mobile (React Native + Expo) para organizar grupos, participantes e tarefas.

## Estrutura de pastas

```
OrganizaAi/
├── assets/
│   ├── images/              Logos e imagens (vazio por enquanto)
│   └── icons/               Ícones próprios (os atuais vêm do @expo/vector-icons)
├── supabase/
│   └── schema.sql           Tabelas, regras de acesso e funções do banco (rodar uma vez no Supabase)
├── src/
│   ├── components/          Peças visuais reutilizáveis (Button, Input, TaskCard, GroupCard...)
│   ├── screens/             Uma tela por arquivo (só visual, sem banco)
│   ├── contexts/
│   │   ├── SessaoContext.js Quem está logado
│   │   └── DadosContext.js  Grupos e tarefas do usuário + ações que alteram o banco
│   ├── navigation/
│   │   └── AppNavigation.js Telas, abas e a ligação das telas com os contextos
│   ├── services/            Falam com o banco (Supabase)
│   │   ├── supabase.js        Conexão
│   │   ├── usuarioService.js  Cadastro, login, logout, perfil
│   │   ├── grupoService.js    Listar, criar e editar grupos
│   │   ├── participacaoService.js  Entrar por código e sair
│   │   └── tarefaService.js   Criar, editar, concluir e excluir tarefas
│   ├── styles/
│   │   ├── colors.js        Cores, tons de situação e cores dos avatares
│   │   └── theme.js         Espaçamentos, arredondamentos, sombras e fontes
│   └── utils/               Regras e cálculos, sem nada visual e sem banco
├── eas.json                 Configuração do build do APK
└── App.js                   Ponto de entrada
```
## Telas

| Tela | Para que serve |
|---|---|
| `LoginScreen`, `CadastroScreen` | Entrar e criar conta |
| `HomeScreen` | Resumo, atalhos e grupos recentes (sininho abre as notificações) |
| `NotificacoesScreen` | Prazos, tarefas novas e membros novos dos seus grupos |
| `GruposScreen` | Meus grupos, com busca |
| `CriarGrupoScreen`, `EntrarGrupoScreen` | Criar grupo e entrar com código `ABC-123` |
| `DetalhesGrupoScreen` | Progresso, checklist, participantes e "Sobre o grupo" |
| `ParticipantesScreen` | Código de convite e membros |
| `CriarTarefaScreen` | Criar ou editar tarefa |
| `TarefasScreen` | Minhas tarefas, com filtros (ícone abre o calendário) |
| `CalendarioScreen` | Minhas tarefas por dia de vencimento |
| `PerfilScreen` | Dados do usuário e sair da conta |

## Convenções

- Variáveis, funções e comentários em português; telas terminam em `Screen`.
- Props de ação começam com `ao` (`aoCriar`, `aoEntrar`); props de dados têm o nome do dado.
- Valores fixos ficam em `utils/constantes.js` (ex.: `STATUS_TAREFA.CONCLUIDA`), nunca como texto solto.
- Todo arquivo começa com um comentário dizendo para que serve e quais props recebe.
