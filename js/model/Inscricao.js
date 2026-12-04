class Inscricao {

    #atletaId;
    #competicaoId;

    constructor(atletaId, competicaoId) {
        this.#atletaId = Number(atletaId);
        this.#competicaoId = Number(competicaoId);
    }

    get atletaId() {
        return this.#atletaId;
    }

    set atletaId(valor) {
        this.#atletaId = Number(valor);
    }

    get competicaoId() {
        return this.#competicaoId;
    }

    set competicaoId(valor) {
        this.#competicaoId = Number(valor);
    }

    toString() {
        return "Inscricao{atletaId=" + this.#atletaId + ", competicaoId=" + this.#competicaoId + "}";
    }

    toJSON() {
        return {
            atletaId: this.#atletaId,
            competicaoId: this.#competicaoId
        };
    }
}

export { Inscricao };
