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

    // atletaId não possui setter: atributo de identidade, imutável.

    get competicaoId() {
        return this.#competicaoId;
    }

    // competicaoId não possui setter: atributo de identidade, imutável.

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
