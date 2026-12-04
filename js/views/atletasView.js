import { Visao } from "./Visao.js";
import { carregarSistema } from "../controllers/Sistema.js";

const visao = new Visao();
const MODALIDADES = ["Maratona", "Trail Running"];
const MENSAGENS_EXCLUSAO_ATLETA = {
    ATLETA_COM_INSCRICOES: "Este atleta possui inscrições e não pode ser excluído."
};

let atletaControl;

let modalidadeOriginal = "";

function preencherSelects() {
    const opcoes = [];
    for (let i = 0; i < MODALIDADES.length; i++) {
        opcoes.push({ valor: MODALIDADES[i], texto: MODALIDADES[i] });
    }
    visao.preencherSelect("#atletaModalidade", opcoes, "Selecione", true);
    visao.preencherSelect("#filtroModalidade", opcoes, "Todas");
}

function mascararDocumento(documento) {
    const ultimosDigitos = documento.substring(documento.length - 2);
    return "*********" + ultimosDigitos;
}

function desenharLista(atletas, mensagemVazia) {
    visao.limparTabela("#listaAtletas");
    if (atletas.length === 0) {
        visao.adicionarAviso("#listaAtletas", mensagemVazia, 7);
    }
    for (let i = 0; i < atletas.length; i++) {
        const atleta = atletas[i];
        const acoes = visao.criarGrupoAcoes();
        visao.adicionarBotaoAoGrupo(acoes, "Editar", atleta.id, editarAtleta);
        visao.adicionarBotaoAoGrupo(acoes, "Excluir", atleta.id, excluirAtleta);
        visao.adicionarLinha("#listaAtletas", [atleta.id, atleta.nome, atleta.idade,
            mascararDocumento(atleta.documento), atleta.nacionalidade, atleta.modalidade, acoes]);
    }
}

function atualizarLista() {
    const modalidade = visao.valor("#filtroModalidade");
    if (modalidade === "") {
        desenharLista(atletaControl.atletas, "Nenhum atleta cadastrado.");
    } else {
        desenharLista(atletaControl.filtrarPorModalidade(modalidade), "Nenhum atleta encontrado para esta modalidade.");
    }
}

function limparFormulario() {
    visao.definirValor("#atletaId", "");
    visao.definirValor("#atletaNome", "");
    visao.definirValor("#atletaIdade", "");
    visao.definirValor("#atletaDocumento", "");
    visao.definirValor("#atletaNacionalidade", "");
    visao.definirValor("#atletaModalidade", "");
    visao.mostrar("#campoAtletaModalidade", true);
    visao.escrever("#tituloFormulario", "Novo atleta");
    visao.escrever("#botaoSalvar", "Cadastrar");
    modalidadeOriginal = "";
}

function salvarAtleta(evento) {
    evento.preventDefault();
    const id = visao.valor("#atletaId");
    const nome = visao.valor("#atletaNome");
    const idade = visao.valor("#atletaIdade");
    const documento = visao.valor("#atletaDocumento");
    const nacionalidade = visao.valor("#atletaNacionalidade");
    const modalidade = visao.valor("#atletaModalidade");

    const mapaCampos = {
        nome: "#atletaNome",
        idade: "#atletaIdade",
        documento: "#atletaDocumento",
        nacionalidade: "#atletaNacionalidade",
        modalidade: "#atletaModalidade"
    };

    let resultado;
    if (id === "") {
        resultado = atletaControl.cadastrarAtleta(nome, idade, documento, nacionalidade, modalidade);
    } else {
        resultado = atletaControl.atualizarAtleta(id, nome, idade, documento, nacionalidade, modalidade, modalidadeOriginal);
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

function editarAtleta(id) {
    const atleta = atletaControl.consultar(id);
    if (atleta !== null) {
        visao.definirValor("#atletaId", atleta.id);
        visao.definirValor("#atletaNome", atleta.nome);
        visao.definirValor("#atletaIdade", atleta.idade);
        visao.definirValor("#atletaDocumento", atleta.documento);
        visao.definirValor("#atletaNacionalidade", atleta.nacionalidade);
        visao.definirValor("#atletaModalidade", atleta.modalidade);
        visao.mostrar("#campoAtletaModalidade", false);
        visao.escrever("#tituloFormulario", "Editar atleta");
        visao.escrever("#botaoSalvar", "Salvar alterações");
        modalidadeOriginal = atleta.modalidade;
        visao.elemento("#secaoFormularioAtleta").scrollIntoView();
    }
}

function excluirAtleta(id) {
    const validacao = atletaControl.validarRemocao(id);
    if (validacao !== "ATLETA_LIBERADO_PARA_EXCLUSAO") {
        alert(MENSAGENS_EXCLUSAO_ATLETA[validacao]);
        return;
    }

    if (confirm("Deseja realmente excluir este atleta?")) {
        const resultado = atletaControl.remover(id);
        if (resultado !== "ATLETA_EXCLUIDO") {
            alert(MENSAGENS_EXCLUSAO_ATLETA[resultado]);
            return;
        }
        limparFormulario();
        atualizarLista();
    }
}

function iniciar() {
    const sistema = carregarSistema();
    atletaControl = sistema.atletaControl;

    preencherSelects();
    visao.elemento("#formAtleta").addEventListener("submit", salvarAtleta);
    visao.elemento("#filtroModalidade").addEventListener("change", atualizarLista);
    visao.elemento("#botaoLimpar").addEventListener("click", limparFormulario);

    atualizarLista();
}

iniciar();
