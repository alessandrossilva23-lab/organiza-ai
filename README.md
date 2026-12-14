# Organiza Aí

App mobile (React Native + Expo) para organizar grupos, participantes e tarefas.
Banco online (Supabase) com 4 tabelas: usuario, grupo, participa e tarefa.

> **Estado atual:** telas, navegação real, login e banco no Supabase prontos.
> Faltam os lembretes de prazo no celular e o botão de agenda (próxima etapa).
> Para abrir no VS Code, ligar o banco e gerar o APK, veja **GUIA-VSCODE-ANDROID.md**.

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
├── .env.example             Modelo do .env.local (URL e chave pública do Supabase)
├── eas.json                 Configuração do build do APK
├── GUIA-VSCODE-ANDROID.md   Passo a passo do VS Code ao celular
└── App.js                   Ponto de entrada
```

## Como os dados fluem

```
Tela (screens/)  →  Rota (AppNavigation.js)  →  Contexto (contexts/)  →  Serviço (services/)  →  Supabase
   só visual          entrega as props            guarda o estado          fala com o banco       regras (RLS)
```

Os serviços devolvem sempre `{ ok, mensagem, dados }` e nunca lançam erro, então as telas só precisam mostrar a mensagem.

## Quem pode o quê (regras do banco)

| Ação | Quem pode |
|---|---|
| Ver grupo, participantes e tarefas | Quem participa do grupo |
| Criar grupo / entrar por código / sair | Qualquer usuário logado (por funções do banco) |
| Editar o grupo | Administrador |
| Criar tarefa | Qualquer participante |
| Editar ou concluir tarefa | Administrador ou o responsável pela tarefa |
| Excluir tarefa | Administrador |

Ao sair, o último administrador passa a função ao membro mais antigo; se era a última pessoa, o grupo é apagado.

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

## Como o código está dividido

| Camada | Responsabilidade | Regra de ouro |
|---|---|---|
| `screens/` | Montar a tela e reagir aos toques | Não conhece banco nem navegação: recebe tudo por *props* |
| `components/` | Pedaços visuais reutilizáveis | Recebem tudo por *props*, não buscam dados |
| `navigation/` | Ligar cada tela aos dados e às ações | É o único lugar que junta telas e contextos |
| `contexts/` | Guardar o estado do app (sessão, grupos) | Telas não chamam serviços direto |
| `services/` | Falar com o Supabase | Só aqui existe código do Supabase |
| `utils/` | Validar, calcular e formatar | Nada visual e nada de banco |
| `styles/` | Aparência | Nenhuma cor ou medida "solta" fora dela |

## "Quero mudar..." → onde mexer

| Quero mudar | Arquivo |
|---|---|
| Uma cor do app inteiro | `src/styles/colors.js` |
| Espaçamento, arredondamento ou fonte | `src/styles/theme.js` |
| As categorias de grupo (Estudos, Amigos...) | `src/utils/constantes.js` |
| Regras de campos (tamanho, e-mail, senha) | `src/utils/validacoes.js` |
| Quem pode o quê (regras de acesso) | `supabase/schema.sql` (seção 4) |
| Quando uma tarefa vira "Atenção" ou "Atraso" | `situacaoTarefa()` em `src/utils/resumos.js` |
| Quais avisos aparecem em Notificações | `src/utils/avisos.js` |
| Formato do código de convite | `src/utils/codigoConvite.js` |
| Textos de aviso de sucesso e erro | `src/utils/mensagens.js` |
| Visual de um cartão | `src/components/GroupCard.js` ou `TaskCard.js` |
| Uma tela específica | `src/screens/NomeDaTelaScreen.js` |

## Convenções

- Variáveis, funções e comentários em português; telas terminam em `Screen`.
- Props de ação começam com `ao` (`aoCriar`, `aoEntrar`); props de dados têm o nome do dado.
- Valores fixos ficam em `utils/constantes.js` (ex.: `STATUS_TAREFA.CONCLUIDA`), nunca como texto solto.
- Todo arquivo começa com um comentário dizendo para que serve e quais props recebe.

## Dependências

`expo-linear-gradient` (degradê), `expo-clipboard` (copiar código), `expo-sqlite` (guarda a sessão do login),
`@supabase/supabase-js` (banco), `react-native-screens` e `react-native-safe-area-context` (navegação) e
`@react-navigation/native`, `native-stack` e `bottom-tabs`. Os ícones (`@expo/vector-icons`) já vêm no Expo.
Instale as do Expo sempre com `npx expo install nome-da-biblioteca`.
Próxima etapa: `expo-notifications` e `expo-calendar`.
