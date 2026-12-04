import { Competicao } from "./Competicao.js";

class Maratona extends Competicao {

    #pontosHidratacao;
    #objetivos;

    constructor(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim, pontosHidratacao, objetivos) {
        super(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim);
        this.#pontosHidratacao = Number(pontosHidratacao);
        this.#objetivos = objetivos;
    }

    get pontosHidratacao() {
        return this.#pontosHidratacao;
    }

    set pontosHidratacao(valor) {
        this.#pontosHidratacao = Number(valor);
    }

    get objetivos() {
        return this.#objetivos;
    }

    set objetivos(valor) {
        this.#objetivos = valor;
    }

    get modalidade() {
        return "Maratona";
    }

    toJSON() {
        return {
            ...super.toJSON(),
            pontosHidratacao: this.#pontosHidratacao,
            objetivos: this.#objetivos
        };
    }
}

export { Maratona };
