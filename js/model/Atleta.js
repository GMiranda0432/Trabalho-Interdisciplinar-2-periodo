class Atleta {

    #id;
    #nome;
    #idade;
    #documento;
    #nacionalidade;
    #modalidade;

    constructor(id, nome, idade, documento, nacionalidade, modalidade) {
        // id e documento são atributos de identidade: validados e atribuídos
        // diretamente, sem setter (imutáveis após a criação).
        const idNumero = Number(id);
        if (!Number.isFinite(idNumero) || idNumero <= 0) {
            throw Object.assign(new Error("O id deve ser um número positivo."), { campo: "id" });
        }
        this.#id = idNumero;

        this.#validarDocumento(documento);
        this.#documento = documento;

        // Demais atributos usam os setters, que validam os valores.
        this.nome = nome;
        this.idade = idade;
        this.nacionalidade = nacionalidade;
        this.modalidade = modalidade;
    }

    #validarDocumento(documento) {
        if (typeof documento !== "string" || documento.trim() === "") {
            throw Object.assign(new Error("Informe o documento (CPF) do atleta."), { campo: "documento" });
        }
        if (documento.length !== 11) {
            throw Object.assign(new Error("O documento deve ter 11 dígitos numéricos (CPF)."), { campo: "documento" });
        }
        for (let i = 0; i < documento.length; i++) {
            const caractere = documento[i];
            if (caractere < "0" || caractere > "9") {
                throw Object.assign(new Error("O documento deve ter 11 dígitos numéricos (CPF)."), { campo: "documento" });
            }
        }
    }

    get id() {
        return this.#id;
    }

    // id não possui setter: atributo de identidade, imutável.

    get nome() {
        return this.#nome;
    }

    set nome(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw Object.assign(new Error("Informe o nome do atleta."), { campo: "nome" });
        }
        this.#nome = valor;
    }

    get idade() {
        return this.#idade;
    }

    set idade(valor) {
        const idadeNumero = Number(valor);
        if (!Number.isFinite(idadeNumero) || idadeNumero < 18) {
            throw Object.assign(new Error("A idade deve ser maior ou igual a 18 anos."), { campo: "idade" });
        }
        this.#idade = idadeNumero;
    }

    get documento() {
        return this.#documento;
    }

    // documento não possui setter: atributo de identidade, imutável.

    get nacionalidade() {
        return this.#nacionalidade;
    }

    set nacionalidade(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw Object.assign(new Error("Informe a nacionalidade do atleta."), { campo: "nacionalidade" });
        }
        this.#nacionalidade = valor;
    }

    get modalidade() {
        return this.#modalidade;
    }

    set modalidade(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw Object.assign(new Error("Selecione a modalidade do atleta."), { campo: "modalidade" });
        }
        this.#modalidade = valor;
    }

    toString() {
        return "Atleta{" + JSON.stringify(this.toJSON()) + "}";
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
