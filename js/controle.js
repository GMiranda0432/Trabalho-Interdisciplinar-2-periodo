/*
 * CONTROLLER (camada de controle)
 * Responsável pelas regras de negócio e pelo CRUD sobre os arrays de objetos.
 * Cada controller guarda um vetor privado e oferece operações de
 * cadastrar, consultar, atualizar, remover e filtrar.
 * A persistência (JSON inicial e localStorage) fica em Armazenamento.
 */

import { Atleta, Maratona, TrailRunning, Inscricao } from "./model.js";
import DADOS_INICIAIS from "../data/dados.json" with { type: "json" };

/* Cria a subclasse correta de Competicao a partir do tipo informado. */
function criarCompeticao(objeto) {
    if (objeto.tipo === "Maratona") {
        return new Maratona(objeto.id, objeto.nome, objeto.local, objeto.data,
            objeto.distancia, objeto.maxParticipantes, objeto.horarioInicio, objeto.horarioFim,
            objeto.pontosHidratacao, objeto.objetivos);
    } else {
        return new TrailRunning(objeto.id, objeto.nome, objeto.local, objeto.data,
            objeto.distancia, objeto.maxParticipantes, objeto.horarioInicio, objeto.horarioFim,
            objeto.grauDificuldade, objeto.quantidadeCheckpoints);
    }
}

class AtletaController {

    #atletas;

    constructor() {
        this.#atletas = [];
    }

    get atletas() {
        const copia = [];
        for (let i = 0; i < this.#atletas.length; i++) {
            copia.push(this.#atletas[i]);
        }
        return copia;
    }

    proximoId() {
        let maior = 0;
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].id > maior) {
                maior = this.#atletas[i].id;
            }
        }
        return maior + 1;
    }

    cadastrar(atleta) {
        this.#atletas.push(atleta);
    }

    consultar(id) {
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].id === Number(id)) {
                return this.#atletas[i];
            }
        }
        return null;
    }

    atualizar(id, atletaAtualizado) {
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].id === Number(id)) {
                this.#atletas[i] = atletaAtualizado;
            }
        }
    }

    remover(id) {
        const restantes = [];
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].id !== Number(id)) {
                restantes.push(this.#atletas[i]);
            }
        }
        this.#atletas = restantes;
    }

    filtrarPorModalidade(modalidade) {
        const resultado = [];
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].modalidade === modalidade) {
                resultado.push(this.#atletas[i]);
            }
        }
        return resultado;
    }

    /* Verifica se já existe um atleta com o documento informado.
       O idIgnorar serve para a edição não acusar o próprio registro. */
    documentoJaExiste(documento, idIgnorar) {
        let existe = false;
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].documento === documento && this.#atletas[i].id !== Number(idIgnorar)) {
                existe = true;
            }
        }
        return existe;
    }
}

class CompeticaoController {

    #competicoes;

    constructor() {
        this.#competicoes = [];
    }

    get competicoes() {
        const copia = [];
        for (let i = 0; i < this.#competicoes.length; i++) {
            copia.push(this.#competicoes[i]);
        }
        return copia;
    }

    proximoId() {
        let maior = 0;
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].id > maior) {
                maior = this.#competicoes[i].id;
            }
        }
        return maior + 1;
    }

    cadastrar(competicao) {
        this.#competicoes.push(competicao);
    }

    consultar(id) {
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].id === Number(id)) {
                return this.#competicoes[i];
            }
        }
        return null;
    }

    atualizar(id, competicaoAtualizada) {
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].id === Number(id)) {
                this.#competicoes[i] = competicaoAtualizada;
            }
        }
    }

    remover(id) {
        const restantes = [];
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].id !== Number(id)) {
                restantes.push(this.#competicoes[i]);
            }
        }
        this.#competicoes = restantes;
    }

    filtrarPorModalidade(modalidade) {
        const resultado = [];
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].modalidade === modalidade) {
                resultado.push(this.#competicoes[i]);
            }
        }
        return resultado;
    }
}

class InscricaoController {

    #inscricoes;

    constructor() {
        this.#inscricoes = [];
    }

    get inscricoes() {
        const copia = [];
        for (let i = 0; i < this.#inscricoes.length; i++) {
            copia.push(this.#inscricoes[i]);
        }
        return copia;
    }

    cadastrar(inscricao) {
        this.#inscricoes.push(inscricao);
    }

    removerInscricao(atletaId, competicaoId) {
        const restantes = [];
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].atletaId !== Number(atletaId) ||
                this.#inscricoes[i].competicaoId !== Number(competicaoId)) {
                restantes.push(this.#inscricoes[i]);
            }
        }
        this.#inscricoes = restantes;
    }

    jaInscrito(atletaId, competicaoId) {
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].atletaId === Number(atletaId) &&
                this.#inscricoes[i].competicaoId === Number(competicaoId)) {
                return true;
            }
        }
        return false;
    }

    contarPorCompeticao(competicaoId) {
        let total = 0;
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].competicaoId === Number(competicaoId)) {
                total = total + 1;
            }
        }
        return total;
    }

    filtrarPorAtleta(atletaId) {
        const resultado = [];
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].atletaId === Number(atletaId)) {
                resultado.push(this.#inscricoes[i]);
            }
        }
        return resultado;
    }

    filtrarPorCompeticao(competicaoId) {
        const resultado = [];
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].competicaoId === Number(competicaoId)) {
                resultado.push(this.#inscricoes[i]);
            }
        }
        return resultado;
    }

    possuiInscricaoDeAtleta(atletaId) {
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].atletaId === Number(atletaId)) {
                return true;
            }
        }
        return false;
    }

    possuiInscricaoDeCompeticao(competicaoId) {
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].competicaoId === Number(competicaoId)) {
                return true;
            }
        }
        return false;
    }

    /* Associação: vincula um atleta a uma competição. Retorna a mensagem do resultado. */
    inscrever(atleta, competicao) {
        if (atleta.modalidade !== competicao.modalidade) {
            return "A modalidade do atleta é incompatível com a competição.";
        } else if (this.jaInscrito(atleta.id, competicao.id)) {
            return "Este atleta já está inscrito nesta competição.";
        } else if (this.contarPorCompeticao(competicao.id) >= competicao.maxParticipantes) {
            return "O limite de participantes desta competição foi atingido.";
        } else {
            this.#inscricoes.push(new Inscricao(atleta.id, competicao.id));
            return "Inscrição realizada com sucesso.";
        }
    }
}

/* Persistência: carrega o JSON na primeira execução e usa o localStorage depois. */
const Armazenamento = {

    salvar(atletas, competicoes, inscricoes) {
        localStorage.setItem("atletas", JSON.stringify(atletas));
        localStorage.setItem("competicoes", JSON.stringify(competicoes));
        localStorage.setItem("inscricoes", JSON.stringify(inscricoes));
    },

    /* Carrega de forma síncrona: usa o localStorage quando já existe e,
       na primeira execução, grava e devolve os DADOS_INICIAIS. */
    carregar() {
        const atletasSalvos = localStorage.getItem("atletas");
        if (atletasSalvos !== null) {
            return {
                atletas: JSON.parse(atletasSalvos),
                competicoes: JSON.parse(localStorage.getItem("competicoes")),
                inscricoes: JSON.parse(localStorage.getItem("inscricoes"))
            };
        }
        this.salvar(DADOS_INICIAIS.atletas, DADOS_INICIAIS.competicoes, DADOS_INICIAIS.inscricoes);
        return DADOS_INICIAIS;
    }
};

/* Monta os controllers a partir dos dados carregados. */
function carregarSistema() {
    const dados = Armazenamento.carregar();

    const atletaControl = new AtletaController();
    for (let i = 0; i < dados.atletas.length; i++) {
        const a = dados.atletas[i];
        atletaControl.cadastrar(new Atleta(a.id, a.nome, a.idade, a.documento, a.nacionalidade, a.modalidade));
    }

    const compControl = new CompeticaoController();
    for (let i = 0; i < dados.competicoes.length; i++) {
        compControl.cadastrar(criarCompeticao(dados.competicoes[i]));
    }

    const inscricaoControl = new InscricaoController();
    for (let i = 0; i < dados.inscricoes.length; i++) {
        const inscricao = dados.inscricoes[i];
        inscricaoControl.cadastrar(new Inscricao(inscricao.atletaId, inscricao.competicaoId));
    }

    return { atletaControl: atletaControl, compControl: compControl, inscricaoControl: inscricaoControl };
}

/* Grava o estado atual dos três controllers no localStorage. */
function salvarSistema(atletaControl, compControl, inscricaoControl) {
    Armazenamento.salvar(atletaControl.atletas, compControl.competicoes, inscricaoControl.inscricoes);
}

export { criarCompeticao, AtletaController, CompeticaoController, InscricaoController, carregarSistema, salvarSistema };
