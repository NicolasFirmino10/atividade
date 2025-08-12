/**
 * Módulo responsável pelo gerenciamento de tarefas
 * @namespace GerenciadorTarefas
 */
const GerenciadorTarefas = {
    tarefas: [],

    /**
     * Inicializa o gerenciador carregando dados salvos
     */
    inicializar() {
        this.tarefas = Storage.carregar(Storage.CHAVES.TAREFAS);
        Logger.info('Gerenciador de tarefas inicializado', { quantidade: this.tarefas.length });
    },

    /**
     * Cria uma nova tarefa
     * @param {Object} dadosTarefa - Dados da tarefa
     * @param {string} dadosTarefa.titulo - Título da tarefa
     * @param {string} dadosTarefa.descricao - Descrição da tarefa
     * @param {string} dadosTarefa.dataVencimento - Data de vencimento
     * @param {string} dadosTarefa.prioridade - Prioridade (alta, media, baixa)
     * @param {string} dadosTarefa.projetoId - ID do projeto associado
     * @returns {Object} Tarefa criada
     */
    criarTarefa(dadosTarefa) {
        if (!dadosTarefa.titulo || dadosTarefa.titulo.trim() === '') {
            Logger.warn('Tentativa de criar tarefa sem título');
            throw new Error('Título da tarefa é obrigatório');
        }

        const tarefa = {
            id: this._gerarId(),
            titulo: dadosTarefa.titulo.trim(),
            descricao: dadosTarefa.descricao ? dadosTarefa.descricao.trim() : '',
            dataVencimento: dadosTarefa.dataVencimento || null,
            prioridade: dadosTarefa.prioridade || 'media',
            projetoId: dadosTarefa.projetoId || null,
            concluida: false,
            dataCriacao: new Date().toISOString(),
            dataAtualizacao: new Date().toISOString()
        };

        this.tarefas.push(tarefa);
        this._salvarTarefas();
        Logger.info('Tarefa criada', tarefa);
        return tarefa;
    },

    /**
     * Obtém todas as tarefas
     * @returns {Array} Lista de tarefas
     */
    obterTarefas() {
        return [...this.tarefas];
    },

    /**
     * Obtém tarefa por ID
     * @param {string} id - ID da tarefa
     * @returns {Object|null} Tarefa encontrada ou null
     */
    obterTarefaPorId(id) {
        return this.tarefas.find(tarefa => tarefa.id === id) || null;
    },

    /**
     * Obtém tarefas filtradas
     * @param {Object} filtros - Filtros a serem aplicados
     * @param {string} filtros.status - Status (todas, pendentes, concluidas)
     * @param {string} filtros.prioridade - Prioridade (todas, alta, media, baixa)
     * @param {string} filtros.projetoId - ID do projeto
     * @returns {Array} Lista de tarefas filtradas
     */
    obterTarefasFiltradas(filtros = {}) {
        let tarefasFiltradas = [...this.tarefas];

        if (filtros.status && filtros.status !== 'todas') {
            if (filtros.status === 'concluidas') {
                tarefasFiltradas = tarefasFiltradas.filter(tarefa => tarefa.concluida);
            } else if (filtros.status === 'pendentes') {
                tarefasFiltradas = tarefasFiltradas.filter(tarefa => !tarefa.concluida);
            }
        }

        if (filtros.prioridade && filtros.prioridade !== 'todas') {
            tarefasFiltradas = tarefasFiltradas.filter(tarefa => tarefa.prioridade === filtros.prioridade);
        }

        if (filtros.projetoId) {
            tarefasFiltradas = tarefasFiltradas.filter(tarefa => tarefa.projetoId === filtros.projetoId);
        }

        return tarefasFiltradas;
    },

    /**
     * Edita uma tarefa existente
     * @param {string} id - ID da tarefa
     * @param {Object} novosDados - Novos dados da tarefa
     * @returns {Object} Tarefa editada
     */
    editarTarefa(id, novosDados) {
        const tarefa = this.obterTarefaPorId(id);
        if (!tarefa) {
            throw new Error('Tarefa não encontrada');
        }

        if (!novosDados.titulo || novosDados.titulo.trim() === '') {
            throw new Error('Título da tarefa é obrigatório');
        }

        tarefa.titulo = novosDados.titulo.trim();
        tarefa.descricao = novosDados.descricao ? novosDados.descricao.trim() : '';
        tarefa.dataVencimento = novosDados.dataVencimento || null;
        tarefa.prioridade = novosDados.prioridade || tarefa.prioridade;
        tarefa.projetoId = novosDados.projetoId || null;
        tarefa.dataAtualizacao = new Date().toISOString();

        this._salvarTarefas();
        Logger.info('Tarefa editada', tarefa);
        return tarefa;
    },

    /**
     * Alterna o status de conclusão de uma tarefa
     * @param {string} id - ID da tarefa
     * @returns {Object} Tarefa atualizada
     */
    alternarConclusao(id) {
        const tarefa = this.obterTarefaPorId(id);
        if (!tarefa) {
            throw new Error('Tarefa não encontrada');
        }

        tarefa.concluida = !tarefa.concluida;
        tarefa.dataAtualizacao = new Date().toISOString();
        
        this._salvarTarefas();
        Logger.info('Status de conclusão alterado', { id, concluida: tarefa.concluida });
        return tarefa;
    },

    /**
     * Remove uma tarefa
     * @param {string} id - ID da tarefa
     */
    removerTarefa(id) {
        const indice = this.tarefas.findIndex(tarefa => tarefa.id === id);
        if (indice === -1) {
            throw new Error('Tarefa não encontrada');
        }

        const tarefa = this.tarefas[indice];
        this.tarefas.splice(indice, 1);
        this._salvarTarefas();
        Logger.info('Tarefa removida', tarefa);
    },

    /**
     * Remove todas as tarefas de um projeto
     * @param {string} projetoId - ID do projeto
     */
    removerTarefasDoProjeto(projetoId) {
        const tarefasRemovidas = this.tarefas.filter(tarefa => tarefa.projetoId === projetoId);
        this.tarefas = this.tarefas.filter(tarefa => tarefa.projetoId !== projetoId);
        this._salvarTarefas();
        Logger.info('Tarefas do projeto removidas', { projetoId, quantidade: tarefasRemovidas.length });
    },

    /**
     * Gera um ID único para a tarefa
     * @private
     * @returns {string} ID único
     */
    _gerarId() {
        return 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Salva tarefas no localStorage
     * @private
     */
    _salvarTarefas() {
        Storage.salvar(Storage.CHAVES.TAREFAS, this.tarefas);
    }
};