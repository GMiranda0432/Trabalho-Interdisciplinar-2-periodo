class Competicao {

    #id;
    #nome;
    #local;
    #data;
    #horarioInicio;
    #horarioFim;
    #distancia;
    #maxParticipantes;

    constructor(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim) {
        this.#id = Number(id);
        this.#nome = nome;
        this.#local = local;
        this.#data = data;
        this.#distancia = Number(distancia);
        this.#maxParticipantes = Number(maxParticipantes);
        this.#horarioInicio = horarioInicio;
        this.#horarioFim = horarioFim;
    }

    get id() {
        return this.#id;
    }

    // id não possui setter: atributo de identidade, imutável.

    get nome() {
        return this.#nome;
    }

    set nome(valor) {
        this.#nome = valor;
    }

    get local() {
        return this.#local;
    }

    set local(valor) {
        this.#local = valor;
    }

    get data() {
        return this.#data;
    }

    set data(valor) {
        this.#data = valor;
    }

    get horarioInicio() {
        return this.#horarioInicio;
    }

    set horarioInicio(valor) {
        this.#horarioInicio = valor;
    }

    get horarioFim() {
        return this.#horarioFim;
    }

    set horarioFim(valor) {
        this.#horarioFim = valor;
    }

    get distancia() {
        return this.#distancia;
    }

    set distancia(valor) {
        this.#distancia = Number(valor);
    }

    get maxParticipantes() {
        return this.#maxParticipantes;
    }

    set maxParticipantes(valor) {
        this.#maxParticipantes = Number(valor);
    }

    get modalidade() {
        return "Competição";
    }

    toString() {
        return "Competicao{" + JSON.stringify(this.toJSON()) + "}";
    }

    toJSON() {
        return {
            id: this.#id,
            nome: this.#nome,
            local: this.#local,
            data: this.#data,
            horarioInicio: this.#horarioInicio,
            horarioFim: this.#horarioFim,
            distancia: this.#distancia,
            maxParticipantes: this.#maxParticipantes,
            modalidade: this.modalidade
        };
    }
}

export { Competicao };
