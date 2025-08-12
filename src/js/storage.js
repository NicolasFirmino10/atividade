/**
 * Módulo responsável pela persistência de dados no localStorage
 * @namespace Storage
 */
const Storage = {
    /**
     * Chaves utilizadas no localStorage
     * @enum {string}
     */
    CHAVES: {
        PROJETOS: 'todolist_projetos',
        TAREFAS: 'todolist_tarefas'
    },

    /**
     * Salva dados no localStorage
     * @param {string} chave - Chave para armazenamento
     * @param {*} dados - Dados a serem salvos
     */
    salvar(chave, dados) {
        try {
            localStorage.setItem(chave, JSON.stringify(dados));
            Logger.info(`Dados salvos com sucesso`, { chave, quantidade: dados.length });
        } catch (error) {
            Logger.error('Erro ao salvar dados no localStorage', { chave, error: error.message });
        }
    },

    /**
     * Carrega dados do localStorage
     * @param {string} chave - Chave para recuperação
     * @returns {*} Dados recuperados ou array vazio se não existir
     */
    carregar(chave) {
        try {
            const dados = localStorage.getItem(chave);
            const resultado = dados ? JSON.parse(dados) : [];
            Logger.info(`Dados carregados com sucesso`, { chave, quantidade: resultado.length });
            return resultado;
        } catch (error) {
            Logger.error('Erro ao carregar dados do localStorage', { chave, error: error.message });
            return [];
        }
    },

    /**
     * Remove dados do localStorage
     * @param {string} chave - Chave para remoção
     */
    remover(chave) {
        try {
            localStorage.removeItem(chave);
            Logger.info(`Dados removidos com sucesso`, { chave });
        } catch (error) {
            Logger.error('Erro ao remover dados do localStorage', { chave, error: error.message });
        }
    },

    /**
     * Limpa todos os dados da aplicação
     */
    limparTudo() {
        try {
            Object.values(this.CHAVES).forEach(chave => {
                localStorage.removeItem(chave);
            });
            Logger.info('Todos os dados foram limpos');
        } catch (error) {
            Logger.error('Erro ao limpar dados', { error: error.message });
        }
    }
};