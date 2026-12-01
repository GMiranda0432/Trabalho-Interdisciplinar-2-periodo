/*
 * Controller da tela de Atletas.
 * Liga a view aos controllers de domínio: cadastrar, listar, filtrar,
 * editar (atualizar) e excluir (remover) atletas.
 */

import { Visao } from "./visao.js";
import { Atleta } from "./model.js";
import { carregarSistema, salvarSistema } from "./controle.js";

const visao = new Visao();
const MODALIDADES = ["Maratona", "Trail Running"];

let atletaControl;
let compControl;
let inscricaoControl;

/* Guarda a modalidade atual do atleta em edição, para impedir a sua alteração. */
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

/* Valida cada campo com if/else simples, mostrando um alert e focando o campo
   com problema. Só cadastra/atualiza quando todas as checagens passam. */
function salvarAtleta(evento) {
    evento.preventDefault();
    const id = visao.valor("#atletaId");
    const nome = visao.valor("#atletaNome");
    const idade = visao.valor("#atletaIdade");
    const documento = visao.valor("#atletaDocumento");
    const nacionalidade = visao.valor("#atletaNacionalidade");
    const modalidade = visao.valor("#atletaModalidade");

    /* Verifica se o documento tem exatamente 11 dígitos numéricos (CPF). */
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

    if (nome.trim() === "") {
        alert("Informe o nome do atleta.");
        visao.elemento("#atletaNome").focus();
    } else if (!(Number(idade) >= 18)) {
        alert("A idade deve ser maior ou igual a 18 anos.");
        visao.elemento("#atletaIdade").focus();
    } else if (documento.trim() === "") {
        alert("Informe o documento (CPF) do atleta.");
        visao.elemento("#atletaDocumento").focus();
    } else if (!documentoNumerico) {
        alert("O documento deve ter 11 dígitos numéricos (CPF).");
        visao.elemento("#atletaDocumento").focus();
    } else if (atletaControl.documentoJaExiste(documento, id)) {
        alert("Já existe um atleta cadastrado com este documento.");
        visao.elemento("#atletaDocumento").focus();
    } else if (nacionalidade.trim() === "") {
        alert("Informe a nacionalidade do atleta.");
        visao.elemento("#atletaNacionalidade").focus();
    } else if (modalidade === "") {
        alert("Selecione a modalidade do atleta.");
        visao.elemento("#atletaModalidade").focus();
    } else if (id !== "" && modalidade !== modalidadeOriginal) {
        alert("A modalidade do atleta não pode ser alterada na edição.");
        visao.elemento("#atletaModalidade").focus();
    } else {
        if (id === "") {
            atletaControl.cadastrar(new Atleta(atletaControl.proximoId(), nome, idade, documento, nacionalidade, modalidade));
        } else {
            atletaControl.atualizar(Number(id), new Atleta(Number(id), nome, idade, documento, nacionalidade, modalidade));
        }
        salvarSistema(atletaControl, compControl, inscricaoControl);
        limparFormulario();
        atualizarLista();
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
    if (inscricaoControl.possuiInscricaoDeAtleta(id)) {
        alert("Este atleta possui inscrições e não pode ser excluído.");
    } else if (confirm("Deseja realmente excluir este atleta?")) {
        atletaControl.remover(id);
        salvarSistema(atletaControl, compControl, inscricaoControl);
        limparFormulario();
        atualizarLista();
    }
}

function iniciar() {
    const sistema = carregarSistema();
    atletaControl = sistema.atletaControl;
    compControl = sistema.compControl;
    inscricaoControl = sistema.inscricaoControl;

    preencherSelects();
    visao.elemento("#formAtleta").addEventListener("submit", salvarAtleta);
    visao.elemento("#filtroModalidade").addEventListener("change", atualizarLista);
    visao.elemento("#botaoLimpar").addEventListener("click", limparFormulario);

    atualizarLista();
}

iniciar();
