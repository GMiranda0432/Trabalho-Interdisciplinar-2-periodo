class Atleta {

    #id;
    #nome;
    #idade;
    #documento;
    #nacionalidade;
    #modalidade;

    constructor(id, nome, idade, documento, nacionalidade, modalidade) {
        this.#id = Number(id);
        this.#nome = nome;
        this.#idade = Number(idade);
        this.#documento = documento;
        this.#nacionalidade = nacionalidade;
        this.#modalidade = modalidade;
    }

    get id() {
        return this.#id;
    }

    set id(valor) {
        this.#id = Number(valor);
    }

    get nome() {
        return this.#nome;
    }

    set nome(valor) {
        this.#nome = valor;
    }

    get idade() {
        return this.#idade;
    }

    set idade(valor) {
        this.#idade = Number(valor);
    }

    get documento() {
        return this.#documento;
    }

    set documento(valor) {
        this.#documento = valor;
    }

    get nacionalidade() {
        return this.#nacionalidade;
    }

    set nacionalidade(valor) {
        this.#nacionalidade = valor;
    }

    get modalidade() {
        return this.#modalidade;
    }

    set modalidade(valor) {
        this.#modalidade = valor;
    }

    toString() {
        return "Atleta{id=" + this.#id + ", nome='" + this.#nome + "', idade=" + this.#idade +
            ", documento='" + this.#documento + "', nacionalidade='" + this.#nacionalidade +
            "', modalidade='" + this.#modalidade + "'}";
    }

    toJSON() {
        return {
            id: this.#id,
            nome: this.#nome,
            idade: this.#idade,
            documento: this.#documento,
            nacionalidade: this.#nacionalidade,
            modalidade: this.#modalidade
        };
    }
}

export { Atleta };
