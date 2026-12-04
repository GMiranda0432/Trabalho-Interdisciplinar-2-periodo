import { Competicao } from "./Competicao.js";

class TrailRunning extends Competicao {

    #grauDificuldade;
    #quantidadeCheckpoints;

    constructor(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim, grauDificuldade, quantidadeCheckpoints) {
        super(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim);
        this.#grauDificuldade = grauDificuldade;
        this.#quantidadeCheckpoints = Number(quantidadeCheckpoints);
    }

    get grauDificuldade() {
        return this.#grauDificuldade;
    }

    set grauDificuldade(valor) {
        this.#grauDificuldade = valor;
    }

    get quantidadeCheckpoints() {
        return this.#quantidadeCheckpoints;
    }

    set quantidadeCheckpoints(valor) {
        this.#quantidadeCheckpoints = Number(valor);
    }

    get modalidade() {
        return "Trail Running";
    }

    toJSON() {
        return {
            ...super.toJSON(),
            grauDificuldade: this.#grauDificuldade,
            quantidadeCheckpoints: this.#quantidadeCheckpoints
        };
    }
}

export { TrailRunning };
