# Lista de Tarefas - To-Do List

Uma aplicação web de gerenciamento de tarefas desenvolvida em JavaScript Vanilla, seguindo as melhores práticas de desenvolvimento e documentação.

## 📋 Funcionalidades

### Gerenciamento de Tarefas
- ✅ Adicionar novas tarefas com título, descrição, data de vencimento e prioridade
- ✅ Marcar tarefas como concluídas/incompletas
- ✅ Editar tarefas existentes
- ✅ Excluir tarefas
- ✅ Visualizar tarefas filtradas por status (concluídas, pendentes) e prioridade

### Gerenciamento de Projetos
- ✅ Criar e nomear novos projetos
- ✅ Visualizar todas as tarefas de um projeto
- ✅ Editar e excluir projetos (com tratamento para tarefas associadas)
- ✅ Associar tarefas a projetos específicos

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura da aplicação
- **CSS3** - Estilização e responsividade
- **JavaScript Vanilla** - Lógica da aplicação (sem frameworks)
- **localStorage** - Persistência de dados no navegador
- **JSDoc** - Documentação do código

## 📁 Estrutura do Projeto

```
atividade/
├── wireframe/          # Wireframes da interface
├── assets/            # Arquivos de mídia (imagens, ícones, fontes)
├── src/               # Código-fonte principal
│   ├── js/            # Arquivos JavaScript
│   │   ├── logger.js      # Sistema de logging
│   │   ├── storage.js     # Gerenciamento do localStorage
│   │   ├── projeto.js     # Módulo de projetos
│   │   ├── tarefa.js      # Módulo de tarefas
│   │   └── app.js         # Aplicação principal
│   ├── css/           # Arquivos CSS
│   │   └── styles.css     # Estilos da aplicação
│   └── index.html     # Arquivo HTML principal
├── docs/              # Documentação gerada pelo JSDoc
└── README.md          # Este arquivo
```

## 🚀 Como Executar

1. Clone ou baixe este repositório
2. Abra o arquivo `src/index.html` em um navegador web moderno
3. A aplicação estará pronta para uso

## 💡 Como Usar

### Gerenciando Projetos
1. Digite o nome do projeto no campo "Nome do projeto"
2. Clique em "Adicionar Projeto"
3. Clique em um projeto para visualizar suas tarefas
4. Use os botões "Editar" e "Remover" para gerenciar projetos

### Gerenciando Tarefas
1. Preencha os campos do formulário de tarefa
2. Selecione um projeto (opcional)
3. Clique em "Adicionar Tarefa"
4. Use os filtros para visualizar tarefas específicas
5. Use os botões de ação para gerenciar cada tarefa

## 🔧 Funcionalidades Técnicas

### Persistência de Dados
- Todos os dados são salvos automaticamente no localStorage
- A aplicação carrega o estado anterior ao ser aberta
- Não há perda de dados ao fechar o navegador

### Sistema de Logging
- Implementado sistema de logging com níveis: INFO, WARN, ERROR
- Logs são exibidos no console do navegador
- Auxilia na depuração e monitoramento da aplicação

### Responsividade
- Interface adaptável para diferentes tamanhos de tela
- Layout otimizado para desktop e dispositivos móveis

## 📚 Documentação do Código

O código está totalmente documentado usando o padrão JSDoc. Principais módulos:

- **Logger**: Sistema de logging para depuração
- **Storage**: Gerenciamento da persistência no localStorage
- **GerenciadorProjetos**: Operações CRUD para projetos
- **GerenciadorTarefas**: Operações CRUD para tarefas
- **App**: Coordenação da aplicação e interface

## 🎯 Boas Práticas Implementadas

- ✅ Código limpo e bem organizado
- ✅ Nomenclatura significativa e consistente
- ✅ Separação de responsabilidades
- ✅ Evitar repetição de código (DRY)
- ✅ Documentação completa com JSDoc
- ✅ Tratamento de erros
- ✅ Interface intuitiva e responsiva

## 🔍 Filtros Disponíveis

### Por Status
- **Todas**: Exibe todas as tarefas
- **Pendentes**: Apenas tarefas não concluídas
- **Concluídas**: Apenas tarefas concluídas

### Por Prioridade
- **Todas Prioridades**: Exibe todas as tarefas
- **Alta**: Apenas tarefas de alta prioridade
- **Média**: Apenas tarefas de média prioridade
- **Baixa**: Apenas tarefas de baixa prioridade

## 🎨 Interface

A interface foi desenvolvida com foco na usabilidade:
- Layout em duas colunas (projetos e tarefas)
- Cores diferenciadas para prioridades
- Indicadores visuais para tarefas concluídas
- Botões de ação intuitivos
- Formulários organizados e claros

## 📱 Compatibilidade

- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Dispositivos desktop e móveis
- Não requer conexão com internet (funciona offline)

## 🔒 Armazenamento de Dados

Os dados são armazenados localmente no navegador usando localStorage:
- **todolist_projetos**: Lista de projetos
- **todolist_tarefas**: Lista de tarefas

## 🚨 Tratamento de Erros

- Validação de campos obrigatórios
- Mensagens de erro informativas
- Logs detalhados para depuração
- Recuperação graceful de erros

---

**Desenvolvido como atividade avaliativa para a disciplina de Desenvolvimento Web 3**