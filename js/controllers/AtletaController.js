import { Atleta } from "../model/Atleta.js";
import DADOS_INICIAIS from "../../data/dados.json" with { type: "json" };

const CHAVE_ATLETAS = "atletas";

class AtletaController {

    #atletas;

    constructor() {
        this.#atletas = [];
        this.#carregarDados();
    }

    #carregarDados() {
        const salvos = localStorage.getItem(CHAVE_ATLETAS);

        if (salvos !== null) {
            const lista = JSON.parse(salvos);
            for (let i = 0; i < lista.length; i++) {
                const a = lista[i];
                this.#atletas.push(
                    new Atleta(a.id, a.nome, a.idade, a.documento, a.nacionalidade, a.modalidade)
                );
            }
            return;
        }

        const iniciais = DADOS_INICIAIS.atletas || [];
        for (let i = 0; i < iniciais.length; i++) {
            const a = iniciais[i];
            this.#atletas.push(
                new Atleta(a.id, a.nome, a.idade, a.documento, a.nacionalidade, a.modalidade)
            );
        }
        this.#salvarDados();
    }

    #salvarDados() {
        localStorage.setItem(CHAVE_ATLETAS, JSON.stringify(this.#atletas));
    }

    #toDTO(atleta) {
        return {
            id: atleta.id,
            nome: atleta.nome,
            idade: atleta.idade,
            documento: atleta.documento,
            nacionalidade: atleta.nacionalidade,
            modalidade: atleta.modalidade
        };
    }

    get atletas() {
        const copia = [];
        for (let i = 0; i < this.#atletas.length; i++) {
            copia.push(this.#toDTO(this.#atletas[i]));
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
        this.#salvarDados();
    }

    consultar(id) {
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].id === Number(id)) {
                return this.#toDTO(this.#atletas[i]);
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
        this.#salvarDados();
    }

    remover(id) {
        const restantes = [];
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].id !== Number(id)) {
                restantes.push(this.#atletas[i]);
            }
        }
        this.#atletas = restantes;
        this.#salvarDados();
    }

    filtrarPorModalidade(modalidade) {
        const resultado = [];
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].modalidade === modalidade) {
                resultado.push(this.#toDTO(this.#atletas[i]));
            }
        }
        return resultado;
    }

    documentoJaExiste(documento, idIgnorar) {
        let existe = false;
        for (let i = 0; i < this.#atletas.length; i++) {
            if (this.#atletas[i].documento === documento && this.#atletas[i].id !== Number(idIgnorar)) {
                existe = true;
            }
        }
        return existe;
    }

    validar(nome, idade, documento, nacionalidade, modalidade, idIgnorar) {
        if (nome.trim() === "") {
            return { sucesso: false, mensagem: "Informe o nome do atleta.", campo: "nome" };
        } else if (!(Number(idade) >= 18)) {
            return { sucesso: false, mensagem: "A idade deve ser maior ou igual a 18 anos.", campo: "idade" };
        } else if (documento.trim() === "") {
            return { sucesso: false, mensagem: "Informe o documento (CPF) do atleta.", campo: "documento" };
        }

        let documentoNumerico = true;
        if (documento.length !== 11) {
            documentoNumerico = false;
        } else {
            for (let i = 0; i < documento.length; i++) {
                const caractere = documento[i];
                if (caractere < "0" || caractere > "9") {
                    documentoNumerico = false;
                }
            }
        }
        if (!documentoNumerico) {
            return { sucesso: false, mensagem: "O documento deve ter 11 dígitos numéricos (CPF).", campo: "documento" };
        } else if (this.documentoJaExiste(documento, idIgnorar)) {
            return { sucesso: false, mensagem: "Já existe um atleta cadastrado com este documento.", campo: "documento" };
        } else if (nacionalidade.trim() === "") {
            return { sucesso: false, mensagem: "Informe a nacionalidade do atleta.", campo: "nacionalidade" };
        } else if (modalidade === "") {
            return { sucesso: false, mensagem: "Selecione a modalidade do atleta.", campo: "modalidade" };
        }
        return { sucesso: true, mensagem: "" };
    }

    cadastrarAtleta(nome, idade, documento, nacionalidade, modalidade) {
        const validacao = this.validar(nome, idade, documento, nacionalidade, modalidade, null);
        if (!validacao.sucesso) {
            return validacao;
        }
        const atleta = new Atleta(this.proximoId(), nome, idade, documento, nacionalidade, modalidade);
        this.cadastrar(atleta);
        return { sucesso: true, mensagem: "Atleta cadastrado com sucesso." };
    }

    atualizarAtleta(id, nome, idade, documento, nacionalidade, modalidade, modalidadeOriginal) {
        const validacao = this.validar(nome, idade, documento, nacionalidade, modalidade, id);
        if (!validacao.sucesso) {
            return validacao;
        }
        if (modalidade !== modalidadeOriginal) {
            return { sucesso: false, mensagem: "A modalidade do atleta não pode ser alterada na edição.", campo: "modalidade" };
        }
        this.atualizar(Number(id), new Atleta(Number(id), nome, idade, documento, nacionalidade, modalidade));
        return { sucesso: true, mensagem: "Atleta atualizado com sucesso." };
    }
}

export { AtletaController };
