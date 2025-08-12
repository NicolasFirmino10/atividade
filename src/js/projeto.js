/**
 * Módulo responsável pelo gerenciamento de projetos
 * @namespace GerenciadorProjetos
 */
const GerenciadorProjetos = {
    projetos: [],
    projetoAtivo: null,

    /**
     * Inicializa o gerenciador carregando dados salvos
     */
    inicializar() {
        this.projetos = Storage.carregar(Storage.CHAVES.PROJETOS);
        Logger.info('Gerenciador de projetos inicializado', { quantidade: this.projetos.length });
    },

    /**
     * Cria um novo projeto
     * @param {string} nome - Nome do projeto
     * @returns {Object} Projeto criado
     */
    criarProjeto(nome) {
        if (!nome || nome.trim() === '') {
            Logger.warn('Tentativa de criar projeto sem nome');
            throw new Error('Nome do projeto é obrigatório');
        }

        const projeto = {
            id: this._gerarId(),
            nome: nome.trim(),
            dataCriacao: new Date().toISOString()
        };

        this.projetos.push(projeto);
        this._salvarProjetos();
        Logger.info('Projeto criado', projeto);
        return projeto;
    },

    /**
     * Obtém todos os projetos
     * @returns {Array} Lista de projetos
     */
    obterProjetos() {
        return [...this.projetos];
    },

    /**
     * Obtém projeto por ID
     * @param {string} id - ID do projeto
     * @returns {Object|null} Projeto encontrado ou null
     */
    obterProjetoPorId(id) {
        return this.projetos.find(projeto => projeto.id === id) || null;
    },

    /**
     * Edita um projeto existente
     * @param {string} id - ID do projeto
     * @param {string} novoNome - Novo nome do projeto
     * @returns {Object} Projeto editado
     */
    editarProjeto(id, novoNome) {
        if (!novoNome || novoNome.trim() === '') {
            throw new Error('Nome do projeto é obrigatório');
        }

        const projeto = this.obterProjetoPorId(id);
        if (!projeto) {
            throw new Error('Projeto não encontrado');
        }

        projeto.nome = novoNome.trim();
        this._salvarProjetos();
        Logger.info('Projeto editado', projeto);
        return projeto;
    },

    /**
     * Remove um projeto
     * @param {string} id - ID do projeto
     */
    removerProjeto(id) {
        const indice = this.projetos.findIndex(projeto => projeto.id === id);
        if (indice === -1) {
            throw new Error('Projeto não encontrado');
        }

        const projeto = this.projetos[indice];
        this.projetos.splice(indice, 1);
        
        if (this.projetoAtivo && this.projetoAtivo.id === id) {
            this.projetoAtivo = null;
        }

        this._salvarProjetos();
        Logger.info('Projeto removido', projeto);
    },

    /**
     * Define o projeto ativo
     * @param {string} id - ID do projeto
     */
    definirProjetoAtivo(id) {
        if (id) {
            this.projetoAtivo = this.obterProjetoPorId(id);
            if (!this.projetoAtivo) {
                throw new Error('Projeto não encontrado');
            }
        } else {
            this.projetoAtivo = null;
        }
        Logger.info('Projeto ativo definido', this.projetoAtivo);
    },

    /**
     * Gera um ID único para o projeto
     * @private
     * @returns {string} ID único
     */
    _gerarId() {
        return 'proj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Salva projetos no localStorage
     * @private
     */
    _salvarProjetos() {
        Storage.salvar(Storage.CHAVES.PROJETOS, this.projetos);
    }
};