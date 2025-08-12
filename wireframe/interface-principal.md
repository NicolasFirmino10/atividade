# Wireframe - Interface Principal

## Layout Geral

```
+----------------------------------------------------------+
|                    LISTA DE TAREFAS                     |
+----------------------------------------------------------+
|                                                          |
| +----------------------+ +-----------------------------+ |
| |      PROJETOS        | |          TAREFAS            | |
| +----------------------+ +-----------------------------+ |
| |                      | |                             | |
| | [Nome do projeto]    | | Filtros:                    | |
| | [Adicionar Projeto]  | | [Status ▼] [Prioridade ▼]  | |
| |                      | |                             | |
| | ┌──────────────────┐ | | ┌─────────────────────────┐ | |
| | │ Projeto 1        │ | | │ [Título]                │ | |
| | │ [Editar][Remover]│ | | │ [Descrição]             │ | |
| | └──────────────────┘ | | │ [Data] [Prioridade ▼]   │ | |
| |                      | | │ [Projeto ▼]             │ | |
| | ┌──────────────────┐ | | │ [Adicionar Tarefa]      │ | |
| | │ Projeto 2 (ativo)│ | | └─────────────────────────┘ | |
| | │ [Editar][Remover]│ | |                             | |
| | └──────────────────┘ | | ┌─────────────────────────┐ | |
| |                      | | │ ✓ Tarefa Concluída      │ | |
| |                      | | │ Descrição da tarefa...  │ | |
| |                      | | │ Projeto: Projeto 1      │ | |
| |                      | | │ Venc: 15/08/2025 [ALTA] │ | |
| |                      | | │ [Reabrir][Editar][X]    │ | |
| |                      | | └─────────────────────────┘ | |
| |                      | |                             | |
| |                      | | ┌─────────────────────────┐ | |
| |                      | | │ ○ Tarefa Pendente       │ | |
| |                      | | │ Outra descrição...      │ | |
| |                      | | │ Projeto: Projeto 2      │ | |
| |                      | | │ Venc: 20/08/2025 [MED] │ | |
| |                      | | │ [Concluir][Editar][X]   │ | |
| |                      | | └─────────────────────────┘ | |
| +----------------------+ +-----------------------------+ |
+----------------------------------------------------------+
```

## Componentes da Interface

### Seção de Projetos (Esquerda)
- **Formulário de Novo Projeto**
  - Campo de texto para nome do projeto
  - Botão "Adicionar Projeto"

- **Lista de Projetos**
  - Cada projeto em um card
  - Nome do projeto
  - Botões "Editar" e "Remover"
  - Projeto ativo destacado visualmente

### Seção de Tarefas (Direita)
- **Filtros**
  - Dropdown para status (Todas, Pendentes, Concluídas)
  - Dropdown para prioridade (Todas, Alta, Média, Baixa)

- **Formulário de Nova Tarefa**
  - Campo título (obrigatório)
  - Campo descrição (opcional)
  - Campo data de vencimento
  - Dropdown prioridade
  - Dropdown projeto associado
  - Botão "Adicionar Tarefa" / "Salvar Alterações"
  - Botão "Cancelar" (apenas durante edição)

- **Lista de Tarefas**
  - Cards de tarefa com:
    - Checkbox/indicador de status
    - Título da tarefa
    - Descrição (se houver)
    - Informações do projeto
    - Data de vencimento
    - Badge de prioridade (colorido)
    - Botões de ação (Concluir/Reabrir, Editar, Remover)

## Estados Visuais

### Projetos
- **Normal**: Fundo branco, borda cinza
- **Ativo**: Fundo azul claro, borda azul
- **Hover**: Sombra sutil

### Tarefas
- **Pendente**: Fundo branco, texto normal
- **Concluída**: Opacidade reduzida, texto riscado
- **Prioridade Alta**: Badge vermelho
- **Prioridade Média**: Badge laranja
- **Prioridade Baixa**: Badge verde

## Responsividade

### Desktop (> 768px)
- Layout em duas colunas
- Projetos à esquerda (1/3)
- Tarefas à direita (2/3)

### Mobile (≤ 768px)
- Layout em coluna única
- Projetos acima
- Tarefas abaixo
- Filtros em coluna
- Botões de ação empilhados

## Interações

### Projetos
- **Clicar no projeto**: Seleciona/deseleciona como ativo
- **Botão Editar**: Abre prompt para novo nome
- **Botão Remover**: Confirma remoção (avisa sobre tarefas)

### Tarefas
- **Botão Concluir/Reabrir**: Alterna status
- **Botão Editar**: Carrega dados no formulário
- **Botão Remover**: Confirma remoção
- **Filtros**: Atualiza lista automaticamente

### Formulários
- **Enter no campo**: Submete formulário
- **Validação**: Campos obrigatórios destacados
- **Feedback**: Mensagens de erro/sucesso