import { Inscricao } from "../model/Inscricao.js";
import DADOS_INICIAIS from "../../data/dados.json" with { type: "json" };

const CHAVE_INSCRICOES = "inscricoes";

class InscricaoController {

    #inscricoes;

    constructor() {
        this.#inscricoes = [];
        this.#carregarDados();
    }

    #carregarDados() {
        const salvos = localStorage.getItem(CHAVE_INSCRICOES);

        if (salvos !== null) {
            const lista = JSON.parse(salvos);
            for (let i = 0; i < lista.length; i++) {
                const inscricao = lista[i];
                this.#inscricoes.push(new Inscricao(inscricao.atletaId, inscricao.competicaoId));
            }
            return;
        }

        const iniciais = DADOS_INICIAIS.inscricoes || [];
        for (let i = 0; i < iniciais.length; i++) {
            const inscricao = iniciais[i];
            this.#inscricoes.push(new Inscricao(inscricao.atletaId, inscricao.competicaoId));
        }
        this.#salvarDados();
    }

    #salvarDados() {
        localStorage.setItem(CHAVE_INSCRICOES, JSON.stringify(this.#inscricoes));
    }

    #toDTO(inscricao) {
        return {
            atletaId: inscricao.atletaId,
            competicaoId: inscricao.competicaoId
        };
    }

    get inscricoes() {
        const copia = [];
        for (let i = 0; i < this.#inscricoes.length; i++) {
            copia.push(this.#toDTO(this.#inscricoes[i]));
        }
        return copia;
    }

    cadastrar(inscricao) {
        this.#inscricoes.push(inscricao);
        this.#salvarDados();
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
        this.#salvarDados();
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
                resultado.push(this.#toDTO(this.#inscricoes[i]));
            }
        }
        return resultado;
    }

    filtrarPorCompeticao(competicaoId) {
        const resultado = [];
        for (let i = 0; i < this.#inscricoes.length; i++) {
            if (this.#inscricoes[i].competicaoId === Number(competicaoId)) {
                resultado.push(this.#toDTO(this.#inscricoes[i]));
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

    inscrever(atleta, competicao) {
        if (atleta.modalidade !== competicao.modalidade) {
            return "A modalidade do atleta é incompatível com a competição.";
        } else if (this.jaInscrito(atleta.id, competicao.id)) {
            return "Este atleta já está inscrito nesta competição.";
        } else if (this.contarPorCompeticao(competicao.id) >= competicao.maxParticipantes) {
            return "O limite de participantes desta competição foi atingido.";
        } else {
            this.#inscricoes.push(new Inscricao(atleta.id, competicao.id));
            this.#salvarDados();
            return "Inscrição realizada com sucesso.";
        }
    }
}

export { InscricaoController };
