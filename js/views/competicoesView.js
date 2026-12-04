import { Visao } from "./Visao.js";
import { carregarSistema } from "../controllers/Sistema.js";

const visao = new Visao();
const MENSAGENS_EXCLUSAO_COMPETICAO = {
    COMPETICAO_COM_INSCRICOES: "Esta competição possui inscrições e não pode ser excluída."
};

let compControl;

function preencherSelects() {
    const opcoes = [
        { valor: "Maratona", texto: "Maratona" },
        { valor: "TrailRunning", texto: "Trail Running" }
    ];
    visao.preencherSelect("#compTipo", opcoes, "Selecione", true);
    visao.preencherSelect("#filtroModalidade", [
        { valor: "Maratona", texto: "Maratona" },
        { valor: "Trail Running", texto: "Trail Running" }
    ], "Todas");
}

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

function salvarCompeticao(evento) {
    evento.preventDefault();
    const id = visao.valor("#compId");

    const dados = {
        tipo: visao.valor("#compTipo"),
        nome: visao.valor("#compNome"),
        local: visao.valor("#compLocal"),
        data: visao.valor("#compData"),
        horarioInicio: visao.valor("#compHorarioInicio"),
        horarioFim: visao.valor("#compHorarioFim"),
        distancia: visao.valor("#compDistancia"),
        maxParticipantes: visao.valor("#compMaxParticipantes"),
        pontosHidratacao: visao.valor("#compPontosHidratacao"),
        objetivos: visao.valor("#compObjetivos"),
        grauDificuldade: visao.valor("#compGrauDificuldade"),
        quantidadeCheckpoints: visao.valor("#compQuantidadeCheckpoints")
    };

    const mapaCampos = {
        tipo: "#compTipo",
        nome: "#compNome",
        local: "#compLocal",
        data: "#compData",
        horarioInicio: "#compHorarioInicio",
        horarioFim: "#compHorarioFim",
        distancia: "#compDistancia",
        maxParticipantes: "#compMaxParticipantes",
        pontosHidratacao: "#compPontosHidratacao",
        objetivos: "#compObjetivos",
        grauDificuldade: "#compGrauDificuldade",
        quantidadeCheckpoints: "#compQuantidadeCheckpoints"
    };

    let resultado;
    if (id === "") {
        resultado = compControl.cadastrarCompeticao(dados);
    } else {
        resultado = compControl.atualizarCompeticao(id, dados);
    }

    if (resultado.sucesso) {
        limparFormulario();
        atualizarLista();
    } else {
        alert(resultado.mensagem);
        const seletor = mapaCampos[resultado.campo];
        if (seletor) {
            visao.elemento(seletor).focus();
        }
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
    const validacao = compControl.validarRemocao(id);
    if (validacao !== "COMPETICAO_LIBERADA_PARA_EXCLUSAO") {
        alert(MENSAGENS_EXCLUSAO_COMPETICAO[validacao]);
        return;
    }

    if (confirm("Deseja realmente excluir esta competição?")) {
        const resultado = compControl.remover(id);
        if (resultado !== "COMPETICAO_EXCLUIDA") {
            alert(MENSAGENS_EXCLUSAO_COMPETICAO[resultado]);
            return;
        }
        limparFormulario();
        atualizarLista();
    }
}

function iniciar() {
    const sistema = carregarSistema();
    compControl = sistema.compControl;

    preencherSelects();
    ajustarCamposEspecificos();
    visao.elemento("#formCompeticao").addEventListener("submit", salvarCompeticao);
    visao.elemento("#compTipo").addEventListener("change", ajustarCamposEspecificos);
    visao.elemento("#filtroModalidade").addEventListener("change", atualizarLista);
    visao.elemento("#botaoLimpar").addEventListener("click", limparFormulario);

    atualizarLista();
}

iniciar();
