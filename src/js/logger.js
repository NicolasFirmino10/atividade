/**
 * Sistema de logging básico para auxiliar na depuração
 * @namespace Logger
 */
const Logger = {
    /**
     * Níveis de log disponíveis
     * @enum {string}
     */
    NIVEIS: {
        INFO: 'INFO',
        WARN: 'WARN',
        ERROR: 'ERROR'
    },

    /**
     * Registra uma mensagem de informação
     * @param {string} mensagem - Mensagem a ser registrada
     * @param {*} dados - Dados adicionais (opcional)
     */
    info(mensagem, dados = null) {
        this._log(this.NIVEIS.INFO, mensagem, dados);
    },

    /**
     * Registra uma mensagem de aviso
     * @param {string} mensagem - Mensagem a ser registrada
     * @param {*} dados - Dados adicionais (opcional)
     */
    warn(mensagem, dados = null) {
        this._log(this.NIVEIS.WARN, mensagem, dados);
    },

    /**
     * Registra uma mensagem de erro
     * @param {string} mensagem - Mensagem a ser registrada
     * @param {*} dados - Dados adicionais (opcional)
     */
    error(mensagem, dados = null) {
        this._log(this.NIVEIS.ERROR, mensagem, dados);
    },

    /**
     * Método interno para registrar logs
     * @private
     * @param {string} nivel - Nível do log
     * @param {string} mensagem - Mensagem a ser registrada
     * @param {*} dados - Dados adicionais
     */
    _log(nivel, mensagem, dados) {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] ${nivel}: ${mensagem}`;
        
        switch (nivel) {
            case this.NIVEIS.INFO:
                console.log(logMessage, dados || '');
                break;
            case this.NIVEIS.WARN:
                console.warn(logMessage, dados || '');
                break;
            case this.NIVEIS.ERROR:
                console.error(logMessage, dados || '');
                break;
        }
    }
};