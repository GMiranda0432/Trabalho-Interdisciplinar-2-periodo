/*
 * Controller da tela de Competições.
 * Usa a hierarquia Competicao -> Maratona / TrailRunning: dependendo da
 * modalidade escolhida, cria a subclasse correspondente (polimorfismo).
 */

import { Visao } from "./visao.js";
import { criarCompeticao, carregarSistema, salvarSistema } from "./controle.js";

const visao = new Visao();

let compControl;
let atletaControl;
let inscricaoControl;

function preencherSelects() {
    const opcoes = [
        { valor: "Maratona", texto: "Maratona" },
        { valor: "TrailRunning", texto: "Trail Running" }
    ];
    visao.preencherSelect("#compTipo", opcoes, "Selecione", true);
    visao.preencherSelect("#filtroModalidade", opcoes, "Todas");
}

/* Mostra os campos específicos conforme o tipo escolhido (polimorfismo):
   pontos de hidratação e objetivos na Maratona; grau de dificuldade e
   quantidade de checkpoints no Trail Running. */
function ajustarCamposEspecificos() {
    const tipo = visao.valor("#compTipo");
    visao.mostrar("#campoPontosHidratacao", tipo === "Maratona");
    visao.mostrar("#campoObjetivos", tipo === "Maratona");
    visao.mostrar("#campoGrauDificuldade", tipo === "TrailRunning");
    visao.mostrar("#campoQuantidadeCheckpoints", tipo === "TrailRunning");
    visao.elemento("#compPontosHidratacao").required = tipo === "Maratona";
    visao.elemento("#compObjetivos").required = tipo === "Maratona";
    visao.elemento("#compGrauDificuldade").required = tipo === "TrailRunning";
    visao.elemento("#compQuantidadeCheckpoints").required = tipo === "TrailRunning";
}

function desenharLista(competicoes, mensagemVazia) {
    visao.limparTabela("#listaCompeticoes");
    if (competicoes.length === 0) {
        visao.adicionarAviso("#listaCompeticoes", mensagemVazia, 8);
    }
    for (let i = 0; i < competicoes.length; i++) {
        const competicao = competicoes[i];
        const acoes = visao.criarGrupoAcoes();
        visao.adicionarBotaoAoGrupo(acoes, "Editar", competicao.id, editarCompeticao);
        visao.adicionarBotaoAoGrupo(acoes, "Excluir", competicao.id, excluirCompeticao);
        visao.adicionarLinha("#listaCompeticoes", [competicao.id, competicao.nome, competicao.local,
            competicao.data, competicao.distancia, competicao.maxParticipantes, competicao.modalidade, acoes]);
    }
}

function atualizarLista() {
    const modalidade = visao.valor("#filtroModalidade");
    if (modalidade === "") {
        desenharLista(compControl.competicoes, "Nenhuma competição cadastrada.");
    } else {
        desenharLista(compControl.filtrarPorModalidade(modalidade), "Nenhuma competição encontrada para esta modalidade.");
    }
}

function limparFormulario() {
    visao.definirValor("#compId", "");
    visao.definirValor("#compTipo", "");
    visao.definirValor("#compNome", "");
    visao.definirValor("#compLocal", "");
    visao.definirValor("#compData", "");
    visao.definirValor("#compHorarioInicio", "");
    visao.definirValor("#compHorarioFim", "");
    visao.definirValor("#compDistancia", "");
    visao.definirValor("#compMaxParticipantes", "");
    visao.definirValor("#compPontosHidratacao", "");
    visao.definirValor("#compObjetivos", "");
    visao.definirValor("#compGrauDificuldade", "");
    visao.definirValor("#compQuantidadeCheckpoints", "");
    visao.mostrar("#campoCompTipo", true);
    visao.escrever("#tituloFormulario", "Nova competição");
    visao.escrever("#botaoSalvar", "Cadastrar");
    ajustarCamposEspecificos();
}

/* Valida cada campo com if/else simples, mostrando um alert e focando o campo
   com problema. Só cadastra/atualiza quando todas as checagens passam. */
function salvarCompeticao(evento) {
    evento.preventDefault();
    const id = visao.valor("#compId");
    const tipo = visao.valor("#compTipo");
    const nome = visao.valor("#compNome");
    const local = visao.valor("#compLocal");
    const data = visao.valor("#compData");
    const horarioInicio = visao.valor("#compHorarioInicio");
    const horarioFim = visao.valor("#compHorarioFim");
    const distancia = visao.valor("#compDistancia");
    const maxParticipantes = visao.valor("#compMaxParticipantes");
    const pontosHidratacao = visao.valor("#compPontosHidratacao");
    const objetivos = visao.valor("#compObjetivos");
    const grauDificuldade = visao.valor("#compGrauDificuldade");
    const quantidadeCheckpoints = visao.valor("#compQuantidadeCheckpoints");

    if (tipo === "") {
        alert("Selecione a modalidade da competição.");
        visao.elemento("#compTipo").focus();
    } else if (nome.trim() === "") {
        alert("Informe o nome da competição.");
        visao.elemento("#compNome").focus();
    } else if (local.trim() === "") {
        alert("Informe o local da competição.");
        visao.elemento("#compLocal").focus();
    } else if (data === "") {
        alert("Informe a data da competição.");
        visao.elemento("#compData").focus();
    } else if (horarioInicio === "") {
        alert("Informe o horário de início.");
        visao.elemento("#compHorarioInicio").focus();
    } else if (horarioFim === "") {
        alert("Informe o horário de fim.");
        visao.elemento("#compHorarioFim").focus();
    } else if (horarioFim <= horarioInicio) {
        alert("O horário de fim deve ser posterior ao horário de início.");
        visao.elemento("#compHorarioFim").focus();
    } else if (Number(distancia) <= 0) {
        alert("A distância deve ser maior que zero.");
        visao.elemento("#compDistancia").focus();
    } else if (Number(maxParticipantes) <= 0) {
        alert("O máximo de participantes deve ser maior que zero.");
        visao.elemento("#compMaxParticipantes").focus();
    } else if (tipo === "Maratona" && (pontosHidratacao.trim() === "" || !(Number(pontosHidratacao) >= 0))) {
        alert("Informe os pontos de hidratação. O valor deve ser igual ou maior que zero.");
        visao.elemento("#compPontosHidratacao").focus();
    } else if (tipo === "Maratona" && objetivos.trim() === "") {
        alert("Informe os objetivos da maratona.");
        visao.elemento("#compObjetivos").focus();
    } else if (tipo === "TrailRunning" && grauDificuldade.trim() === "") {
        alert("Informe o grau de dificuldade do Trail Running.");
        visao.elemento("#compGrauDificuldade").focus();
    } else if (tipo === "TrailRunning" && (quantidadeCheckpoints.trim() === "" || !(Number(quantidadeCheckpoints) >= 0))) {
        alert("Informe a quantidade de checkpoints. O valor deve ser igual ou maior que zero.");
        visao.elemento("#compQuantidadeCheckpoints").focus();
    } else {
        let identificador;
        if (id === "") {
            identificador = compControl.proximoId();
        } else {
            identificador = Number(id);
        }

        const objeto = {
            tipo: tipo,
            id: identificador,
            nome: nome,
            local: local,
            data: data,
            horarioInicio: horarioInicio,
            horarioFim: horarioFim,
            distancia: distancia,
            maxParticipantes: maxParticipantes,
            pontosHidratacao: pontosHidratacao,
            objetivos: objetivos,
            grauDificuldade: grauDificuldade,
            quantidadeCheckpoints: quantidadeCheckpoints
        };
        const competicao = criarCompeticao(objeto);

        if (id === "") {
            compControl.cadastrar(competicao);
        } else {
            compControl.atualizar(identificador, competicao);
        }

        salvarSistema(atletaControl, compControl, inscricaoControl);
        limparFormulario();
        atualizarLista();
    }
}

function editarCompeticao(id) {
    const competicao = compControl.consultar(id);
    if (competicao !== null) {
        visao.definirValor("#compId", competicao.id);
        visao.definirValor("#compTipo", competicao.modalidade === "Maratona" ? "Maratona" : "TrailRunning");
        visao.definirValor("#compNome", competicao.nome);
        visao.definirValor("#compLocal", competicao.local);
        visao.definirValor("#compData", competicao.data);
        visao.definirValor("#compHorarioInicio", competicao.horarioInicio);
        visao.definirValor("#compHorarioFim", competicao.horarioFim);
        visao.definirValor("#compDistancia", competicao.distancia);
        visao.definirValor("#compMaxParticipantes", competicao.maxParticipantes);
        visao.definirValor("#compPontosHidratacao", competicao.pontosHidratacao);
        visao.definirValor("#compObjetivos", competicao.objetivos);
        visao.definirValor("#compGrauDificuldade", competicao.grauDificuldade);
        visao.definirValor("#compQuantidadeCheckpoints", competicao.quantidadeCheckpoints);
        visao.mostrar("#campoCompTipo", false);
        visao.escrever("#tituloFormulario", "Editar competição");
        visao.escrever("#botaoSalvar", "Salvar alterações");
        ajustarCamposEspecificos();
        visao.elemento("#secaoFormularioCompeticao").scrollIntoView();
    }
}

function excluirCompeticao(id) {
    if (inscricaoControl.possuiInscricaoDeCompeticao(id)) {
        alert("Esta competição possui inscrições e não pode ser excluída.");
    } else if (confirm("Deseja realmente excluir esta competição?")) {
        compControl.remover(id);
        salvarSistema(atletaControl, compControl, inscricaoControl);
        limparFormulario();
        atualizarLista();
    }
}

function iniciar() {
    const sistema = carregarSistema();
    compControl = sistema.compControl;
    atletaControl = sistema.atletaControl;
    inscricaoControl = sistema.inscricaoControl;

    preencherSelects();
    ajustarCamposEspecificos();
    visao.elemento("#formCompeticao").addEventListener("submit", salvarCompeticao);
    visao.elemento("#compTipo").addEventListener("change", ajustarCamposEspecificos);
    visao.elemento("#filtroModalidade").addEventListener("change", atualizarLista);
    visao.elemento("#botaoLimpar").addEventListener("click", limparFormulario);

    atualizarLista();
}

iniciar();
