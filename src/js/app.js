/**
 * Aplicação principal de Lista de Tarefas
 * @namespace App
 */
const App = {
    elementos: {},
    tarefaEditando: null,

    /**
     * Inicializa a aplicação
     */
    inicializar() {
        Logger.info('Iniciando aplicação');
        this._obterElementos();
        this._configurarEventos();
        
        GerenciadorProjetos.inicializar();
        GerenciadorTarefas.inicializar();
        
        this._renderizarProjetos();
        this._renderizarTarefas();
        this._atualizarSelectProjetos();
        
        Logger.info('Aplicação inicializada com sucesso');
    },

    /**
     * Obtém referências dos elementos DOM
     * @private
     */
    _obterElementos() {
        this.elementos = {
            novoProjetoInput: document.getElementById('novo-projeto'),
            adicionarProjetoBtn: document.getElementById('adicionar-projeto'),
            listaProjetosDiv: document.getElementById('lista-projetos'),
            
            tituloTarefaInput: document.getElementById('titulo-tarefa'),
            descricaoTarefaTextarea: document.getElementById('descricao-tarefa'),
            dataVencimentoInput: document.getElementById('data-vencimento'),
            prioridadeTarefaSelect: document.getElementById('prioridade-tarefa'),
            projetoTarefaSelect: document.getElementById('projeto-tarefa'),
            adicionarTarefaBtn: document.getElementById('adicionar-tarefa'),
            cancelarEdicaoBtn: document.getElementById('cancelar-edicao'),
            
            filtroStatusSelect: document.getElementById('filtro-status'),
            filtroPrioridadeSelect: document.getElementById('filtro-prioridade'),
            listaTarefasDiv: document.getElementById('lista-tarefas')
        };
    },

    /**
     * Configura os eventos da aplicação
     * @private
     */
    _configurarEventos() {
        this.elementos.adicionarProjetoBtn.addEventListener('click', () => this._adicionarProjeto());
        this.elementos.novoProjetoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this._adicionarProjeto();
        });

        this.elementos.adicionarTarefaBtn.addEventListener('click', () => this._adicionarOuEditarTarefa());
        this.elementos.cancelarEdicaoBtn.addEventListener('click', () => this._cancelarEdicao());

        this.elementos.filtroStatusSelect.addEventListener('change', () => this._renderizarTarefas());
        this.elementos.filtroPrioridadeSelect.addEventListener('change', () => this._renderizarTarefas());
    },

    /**
     * Adiciona um novo projeto
     * @private
     */
    _adicionarProjeto() {
        const nome = this.elementos.novoProjetoInput.value.trim();
        if (!nome) {
            alert('Por favor, insira um nome para o projeto');
            return;
        }

        try {
            GerenciadorProjetos.criarProjeto(nome);
            this.elementos.novoProjetoInput.value = '';
            this._renderizarProjetos();
            this._atualizarSelectProjetos();
        } catch (error) {
            Logger.error('Erro ao criar projeto', error);
            alert('Erro ao criar projeto: ' + error.message);
        }
    },

    /**
     * Renderiza a lista de projetos
     * @private
     */
    _renderizarProjetos() {
        const projetos = GerenciadorProjetos.obterProjetos();
        const container = this.elementos.listaProjetosDiv;
        
        container.innerHTML = '';

        projetos.forEach(projeto => {
            const projetoDiv = document.createElement('div');
            projetoDiv.className = 'projeto-item';
            if (GerenciadorProjetos.projetoAtivo && GerenciadorProjetos.projetoAtivo.id === projeto.id) {
                projetoDiv.classList.add('ativo');
            }

            projetoDiv.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span>${projeto.nome}</span>
                    <div>
                        <button onclick="App._editarProjeto('${projeto.id}')" class="success">Editar</button>
                        <button onclick="App._removerProjeto('${projeto.id}')" class="danger">Remover</button>
                    </div>
                </div>
            `;

            projetoDiv.addEventListener('click', (e) => {
                if (e.target.tagName !== 'BUTTON') {
                    this._selecionarProjeto(projeto.id);
                }
            });

            container.appendChild(projetoDiv);
        });
    },

    /**
     * Seleciona um projeto
     * @private
     * @param {string} projetoId - ID do projeto
     */
    _selecionarProjeto(projetoId) {
        const projetoAtual = GerenciadorProjetos.projetoAtivo;
        if (projetoAtual && projetoAtual.id === projetoId) {
            GerenciadorProjetos.definirProjetoAtivo(null);
        } else {
            GerenciadorProjetos.definirProjetoAtivo(projetoId);
        }
        this._renderizarProjetos();
        this._renderizarTarefas();
    },

    /**
     * Edita um projeto
     * @private
     * @param {string} projetoId - ID do projeto
     */
    _editarProjeto(projetoId) {
        const projeto = GerenciadorProjetos.obterProjetoPorId(projetoId);
        if (!projeto) return;

        const novoNome = prompt('Novo nome do projeto:', projeto.nome);
        if (novoNome && novoNome.trim() !== '') {
            try {
                GerenciadorProjetos.editarProjeto(projetoId, novoNome);
                this._renderizarProjetos();
                this._atualizarSelectProjetos();
            } catch (error) {
                Logger.error('Erro ao editar projeto', error);
                alert('Erro ao editar projeto: ' + error.message);
            }
        }
    },

    /**
     * Remove um projeto
     * @private
     * @param {string} projetoId - ID do projeto
     */
    _removerProjeto(projetoId) {
        const projeto = GerenciadorProjetos.obterProjetoPorId(projetoId);
        if (!projeto) return;

        const tarefasDoProjeto = GerenciadorTarefas.obterTarefasFiltradas({ projetoId });
        let mensagem = `Tem certeza que deseja remover o projeto "${projeto.nome}"?`;
        
        if (tarefasDoProjeto.length > 0) {
            mensagem += `\n\nEste projeto possui ${tarefasDoProjeto.length} tarefa(s) associada(s) que também serão removidas.`;
        }

        if (confirm(mensagem)) {
            try {
                GerenciadorTarefas.removerTarefasDoProjeto(projetoId);
                GerenciadorProjetos.removerProjeto(projetoId);
                this._renderizarProjetos();
                this._renderizarTarefas();
                this._atualizarSelectProjetos();
            } catch (error) {
                Logger.error('Erro ao remover projeto', error);
                alert('Erro ao remover projeto: ' + error.message);
            }
        }
    },

    /**
     * Atualiza o select de projetos no formulário de tarefas
     * @private
     */
    _atualizarSelectProjetos() {
        const select = this.elementos.projetoTarefaSelect;
        const projetos = GerenciadorProjetos.obterProjetos();
        
        select.innerHTML = '<option value="">Sem projeto</option>';
        
        projetos.forEach(projeto => {
            const option = document.createElement('option');
            option.value = projeto.id;
            option.textContent = projeto.nome;
            select.appendChild(option);
        });
    },

    /**
     * Adiciona uma nova tarefa ou edita uma existente
     * @private
     */
    _adicionarOuEditarTarefa() {
        const dadosTarefa = {
            titulo: this.elementos.tituloTarefaInput.value,
            descricao: this.elementos.descricaoTarefaTextarea.value,
            dataVencimento: this.elementos.dataVencimentoInput.value,
            prioridade: this.elementos.prioridadeTarefaSelect.value,
            projetoId: this.elementos.projetoTarefaSelect.value || null
        };

        try {
            if (this.tarefaEditando) {
                GerenciadorTarefas.editarTarefa(this.tarefaEditando.id, dadosTarefa);
                this._cancelarEdicao();
            } else {
                GerenciadorTarefas.criarTarefa(dadosTarefa);
            }
            
            this._limparFormularioTarefa();
            this._renderizarTarefas();
        } catch (error) {
            Logger.error('Erro ao salvar tarefa', error);
            alert('Erro ao salvar tarefa: ' + error.message);
        }
    },

    /**
     * Limpa o formulário de tarefa
     * @private
     */
    _limparFormularioTarefa() {
        this.elementos.tituloTarefaInput.value = '';
        this.elementos.descricaoTarefaTextarea.value = '';
        this.elementos.dataVencimentoInput.value = '';
        this.elementos.prioridadeTarefaSelect.value = 'media';
        this.elementos.projetoTarefaSelect.value = '';
    },

    /**
     * Cancela a edição de tarefa
     * @private
     */
    _cancelarEdicao() {
        this.tarefaEditando = null;
        this.elementos.adicionarTarefaBtn.textContent = 'Adicionar Tarefa';
        this.elementos.cancelarEdicaoBtn.style.display = 'none';
        this._limparFormularioTarefa();
    },

    /**
     * Renderiza a lista de tarefas
     * @private
     */
    _renderizarTarefas() {
        const filtros = {
            status: this.elementos.filtroStatusSelect.value,
            prioridade: this.elementos.filtroPrioridadeSelect.value
        };

        if (GerenciadorProjetos.projetoAtivo) {
            filtros.projetoId = GerenciadorProjetos.projetoAtivo.id;
        }

        const tarefas = GerenciadorTarefas.obterTarefasFiltradas(filtros);
        const container = this.elementos.listaTarefasDiv;
        
        container.innerHTML = '';

        if (tarefas.length === 0) {
            container.innerHTML = '<p>Nenhuma tarefa encontrada.</p>';
            return;
        }

        tarefas.forEach(tarefa => {
            const tarefaDiv = document.createElement('div');
            tarefaDiv.className = `tarefa-item ${tarefa.concluida ? 'concluida' : ''}`;

            const projeto = tarefa.projetoId ? GerenciadorProjetos.obterProjetoPorId(tarefa.projetoId) : null;
            const nomeProjeto = projeto ? projeto.nome : 'Sem projeto';

            tarefaDiv.innerHTML = `
                <div class="tarefa-header">
                    <div class="tarefa-titulo">${tarefa.titulo}</div>
                    <div class="tarefa-prioridade prioridade-${tarefa.prioridade}">${tarefa.prioridade.toUpperCase()}</div>
                </div>
                ${tarefa.descricao ? `<div class="tarefa-descricao">${tarefa.descricao}</div>` : ''}
                <div class="tarefa-info">
                    <div>
                        <strong>Projeto:</strong> ${nomeProjeto}<br>
                        ${tarefa.dataVencimento ? `<strong>Vencimento:</strong> ${this._formatarData(tarefa.dataVencimento)}` : ''}
                    </div>
                    <div class="tarefa-acoes">
                        <button onclick="App._alternarConclusaoTarefa('${tarefa.id}')" class="${tarefa.concluida ? 'danger' : 'success'}">
                            ${tarefa.concluida ? 'Reabrir' : 'Concluir'}
                        </button>
                        <button onclick="App._editarTarefa('${tarefa.id}')">Editar</button>
                        <button onclick="App._removerTarefa('${tarefa.id}')" class="danger">Remover</button>
                    </div>
                </div>
            `;

            container.appendChild(tarefaDiv);
        });
    },

    /**
     * Alterna o status de conclusão de uma tarefa
     * @private
     * @param {string} tarefaId - ID da tarefa
     */
    _alternarConclusaoTarefa(tarefaId) {
        try {
            GerenciadorTarefas.alternarConclusao(tarefaId);
            this._renderizarTarefas();
        } catch (error) {
            Logger.error('Erro ao alterar status da tarefa', error);
            alert('Erro ao alterar status da tarefa: ' + error.message);
        }
    },

    /**
     * Edita uma tarefa
     * @private
     * @param {string} tarefaId - ID da tarefa
     */
    _editarTarefa(tarefaId) {
        const tarefa = GerenciadorTarefas.obterTarefaPorId(tarefaId);
        if (!tarefa) return;

        this.tarefaEditando = tarefa;
        
        this.elementos.tituloTarefaInput.value = tarefa.titulo;
        this.elementos.descricaoTarefaTextarea.value = tarefa.descricao;
        this.elementos.dataVencimentoInput.value = tarefa.dataVencimento || '';
        this.elementos.prioridadeTarefaSelect.value = tarefa.prioridade;
        this.elementos.projetoTarefaSelect.value = tarefa.projetoId || '';
        
        this.elementos.adicionarTarefaBtn.textContent = 'Salvar Alterações';
        this.elementos.cancelarEdicaoBtn.style.display = 'inline-block';
        
        this.elementos.tituloTarefaInput.focus();
    },

    /**
     * Remove uma tarefa
     * @private
     * @param {string} tarefaId - ID da tarefa
     */
    _removerTarefa(tarefaId) {
        const tarefa = GerenciadorTarefas.obterTarefaPorId(tarefaId);
        if (!tarefa) return;

        if (confirm(`Tem certeza que deseja remover a tarefa "${tarefa.titulo}"?`)) {
            try {
                GerenciadorTarefas.removerTarefa(tarefaId);
                this._renderizarTarefas();
                
                if (this.tarefaEditando && this.tarefaEditando.id === tarefaId) {
                    this._cancelarEdicao();
                }
            } catch (error) {
                Logger.error('Erro ao remover tarefa', error);
                alert('Erro ao remover tarefa: ' + error.message);
            }
        }
    },

    /**
     * Formata uma data para exibição
     * @private
     * @param {string} data - Data no formato ISO
     * @returns {string} Data formatada
     */
    _formatarData(data) {
        return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR');
    }
};

// Inicializa a aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    App.inicializar();
});