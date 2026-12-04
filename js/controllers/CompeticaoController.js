import { Maratona } from "../model/Maratona.js";
import { TrailRunning } from "../model/TrailRunning.js";
import { InscricaoController } from "./InscricaoController.js";
import DADOS_INICIAIS from "../../data/dados.json" with { type: "json" };

const CHAVE_COMPETICOES = "competicoes";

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

class CompeticaoController {

    #competicoes;
    #atletaControl;
    #inscricaoControl;

    constructor(inscricaoControl = new InscricaoController()) {
        this.#competicoes = [];
        this.#atletaControl = null;
        this.#inscricaoControl = inscricaoControl;
        this.#carregarDados();
    }

    configurarRelatorios(atletaControl) {
        this.#atletaControl = atletaControl;
    }

    #carregarDados() {
        const salvos = localStorage.getItem(CHAVE_COMPETICOES);

        if (salvos !== null) {
            const lista = JSON.parse(salvos);
            for (let i = 0; i < lista.length; i++) {
                this.#competicoes.push(criarCompeticao(lista[i]));
            }
            return;
        }

        const iniciais = DADOS_INICIAIS.competicoes || [];
        for (let i = 0; i < iniciais.length; i++) {
            this.#competicoes.push(criarCompeticao(iniciais[i]));
        }
        this.#salvarDados();
    }

    #salvarDados() {
        localStorage.setItem(CHAVE_COMPETICOES, JSON.stringify(this.#competicoes));
    }

    #toDTO(competicao) {
        return {
            id: competicao.id,
            nome: competicao.nome,
            local: competicao.local,
            data: competicao.data,
            horarioInicio: competicao.horarioInicio,
            horarioFim: competicao.horarioFim,
            distancia: competicao.distancia,
            maxParticipantes: competicao.maxParticipantes,
            modalidade: competicao.modalidade,
            pontosHidratacao: competicao.pontosHidratacao,
            objetivos: competicao.objetivos,
            grauDificuldade: competicao.grauDificuldade,
            quantidadeCheckpoints: competicao.quantidadeCheckpoints
        };
    }

    get competicoes() {
        const copia = [];
        for (let i = 0; i < this.#competicoes.length; i++) {
            copia.push(this.#toDTO(this.#competicoes[i]));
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
        this.#salvarDados();
    }

    consultar(id) {
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].id === Number(id)) {
                return this.#toDTO(this.#competicoes[i]);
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
        this.#salvarDados();
    }

    remover(id) {
        const codigo = this.validarRemocao(id);
        if (codigo !== "COMPETICAO_LIBERADA_PARA_EXCLUSAO") {
            return codigo;
        }

        const restantes = [];
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].id !== Number(id)) {
                restantes.push(this.#competicoes[i]);
            }
        }
        this.#competicoes = restantes;
        this.#salvarDados();
        return "COMPETICAO_EXCLUIDA";
    }

    validarRemocao(id) {
        if (this.#inscricaoControl.possuiInscricaoDeCompeticao(id)) {
            return "COMPETICAO_COM_INSCRICOES";
        }
        return "COMPETICAO_LIBERADA_PARA_EXCLUSAO";
    }

    filtrarPorModalidade(modalidade) {
        const resultado = [];
        for (let i = 0; i < this.#competicoes.length; i++) {
            if (this.#competicoes[i].modalidade === modalidade) {
                resultado.push(this.#toDTO(this.#competicoes[i]));
            }
        }
        return resultado;
    }

    gerarRelatorioPorCompeticao(id) {
        const competicao = this.consultar(id);
        if (competicao === null) {
            return null;
        }

        const inscricoes = this.#inscricaoControl.filtrarPorCompeticao(competicao.id);
        const participantes = [];
        for (let i = 0; i < inscricoes.length; i++) {
            const atleta = this.#atletaControl.consultar(inscricoes[i].atletaId);
            if (atleta !== null) {
                participantes.push({
                    id: atleta.id,
                    nome: atleta.nome,
                    idade: atleta.idade,
                    nacionalidade: atleta.nacionalidade,
                    modalidade: atleta.modalidade
                });
            }
        }

        return {
            competicao: competicao,
            inscritos: this.#inscricaoControl.contarPorCompeticao(competicao.id),
            participantes: participantes
        };
    }

    gerarRelatorioGeral() {
        const competicoes = this.competicoes;
        const linhas = [];
        for (let i = 0; i < competicoes.length; i++) {
            const inscritos = this.#inscricaoControl.contarPorCompeticao(competicoes[i].id);
            linhas.push({
                id: competicoes[i].id,
                nome: competicoes[i].nome,
                modalidade: competicoes[i].modalidade,
                inscritos: inscritos,
                vagasDisponiveis: competicoes[i].maxParticipantes - inscritos,
                maxParticipantes: competicoes[i].maxParticipantes
            });
        }

        return {
            totalCompeticoes: competicoes.length,
            totalAtletas: this.#atletaControl.atletas.length,
            totalInscricoes: this.#inscricaoControl.inscricoes.length,
            competicoes: linhas
        };
    }

    validar(dados) {
        const tipo = dados.tipo;
        const nome = dados.nome;
        const local = dados.local;
        const data = dados.data;
        const horarioInicio = dados.horarioInicio;
        const horarioFim = dados.horarioFim;
        const distancia = dados.distancia;
        const maxParticipantes = dados.maxParticipantes;
        const pontosHidratacao = dados.pontosHidratacao;
        const objetivos = dados.objetivos;
        const grauDificuldade = dados.grauDificuldade;
        const quantidadeCheckpoints = dados.quantidadeCheckpoints;

        if (tipo === "") {
            return { sucesso: false, mensagem: "Selecione a modalidade da competição.", campo: "tipo" };
        } else if (nome.trim() === "") {
            return { sucesso: false, mensagem: "Informe o nome da competição.", campo: "nome" };
        } else if (local.trim() === "") {
            return { sucesso: false, mensagem: "Informe o local da competição.", campo: "local" };
        } else if (data === "") {
            return { sucesso: false, mensagem: "Informe a data da competição.", campo: "data" };
        } else if (horarioInicio === "") {
            return { sucesso: false, mensagem: "Informe o horário de início.", campo: "horarioInicio" };
        } else if (horarioFim === "") {
            return { sucesso: false, mensagem: "Informe o horário de fim.", campo: "horarioFim" };
        } else if (horarioFim <= horarioInicio) {
            return { sucesso: false, mensagem: "O horário de fim deve ser posterior ao horário de início.", campo: "horarioFim" };
        } else if (Number(distancia) <= 0) {
            return { sucesso: false, mensagem: "A distância deve ser maior que zero.", campo: "distancia" };
        } else if (Number(maxParticipantes) <= 0) {
            return { sucesso: false, mensagem: "O máximo de participantes deve ser maior que zero.", campo: "maxParticipantes" };
        } else if (tipo === "Maratona" && (pontosHidratacao.trim() === "" || !(Number(pontosHidratacao) >= 0))) {
            return { sucesso: false, mensagem: "Informe os pontos de hidratação. O valor deve ser igual ou maior que zero.", campo: "pontosHidratacao" };
        } else if (tipo === "Maratona" && objetivos.trim() === "") {
            return { sucesso: false, mensagem: "Informe os objetivos da maratona.", campo: "objetivos" };
        } else if (tipo === "TrailRunning" && grauDificuldade.trim() === "") {
            return { sucesso: false, mensagem: "Informe o grau de dificuldade do Trail Running.", campo: "grauDificuldade" };
        } else if (tipo === "TrailRunning" && (quantidadeCheckpoints.trim() === "" || !(Number(quantidadeCheckpoints) >= 0))) {
            return { sucesso: false, mensagem: "Informe a quantidade de checkpoints. O valor deve ser igual ou maior que zero.", campo: "quantidadeCheckpoints" };
        }
        return { sucesso: true, mensagem: "" };
    }

    cadastrarCompeticao(dados) {
        const validacao = this.validar(dados);
        if (!validacao.sucesso) {
            return validacao;
        }
        const competicao = criarCompeticao({ ...dados, id: this.proximoId() });
        this.cadastrar(competicao);
        return { sucesso: true, mensagem: "Competição cadastrada com sucesso." };
    }

    atualizarCompeticao(id, dados) {
        const validacao = this.validar(dados);
        if (!validacao.sucesso) {
            return validacao;
        }
        const competicao = criarCompeticao({ ...dados, id: Number(id) });
        this.atualizar(Number(id), competicao);
        return { sucesso: true, mensagem: "Competição atualizada com sucesso." };
    }
}

export { CompeticaoController, criarCompeticao };
