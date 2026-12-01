/*
 * Controller da tela de Inscrições.
 * Cria a associação entre Atleta e Competicao e lista as inscrições,
 * mostrando os nomes a partir dos identificadores (consultando os arrays).
 */

import { Visao } from "./visao.js";
import { carregarSistema, salvarSistema } from "./controle.js";

const visao = new Visao();

let atletaControl;
let compControl;
let inscricaoControl;

function preencherSelects() {
    const opcoesAtletas = [];
    const atletas = atletaControl.atletas;
    for (let i = 0; i < atletas.length; i++) {
        opcoesAtletas.push({ valor: atletas[i].id, texto: atletas[i].nome + " (" + atletas[i].modalidade + ")" });
    }
    visao.preencherSelect("#atletaInscricao", opcoesAtletas, "Selecione", true);

    const opcoesCompeticoes = [];
    const competicoes = compControl.competicoes;
    for (let i = 0; i < competicoes.length; i++) {
        opcoesCompeticoes.push({ valor: competicoes[i].id, texto: competicoes[i].nome + " (" + competicoes[i].modalidade + ")" });
    }
    visao.preencherSelect("#competicaoInscricao", opcoesCompeticoes, "Selecione", true);
}

function desenharLista() {
    visao.limparTabela("#listaInscricoes");
    const inscricoes = inscricaoControl.inscricoes;
    for (let i = 0; i < inscricoes.length; i++) {
        const atleta = atletaControl.consultar(inscricoes[i].atletaId);
        const competicao = compControl.consultar(inscricoes[i].competicaoId);
        let nomeAtleta = "Atleta não encontrado";
        let nomeCompeticao = "Competição não encontrada";
        if (atleta !== null) {
            nomeAtleta = atleta.nome;
        }
        if (competicao !== null) {
            nomeCompeticao = competicao.nome;
        }
        visao.adicionarLinha("#listaInscricoes", [nomeAtleta, nomeCompeticao]);
    }
}

function inscrever(evento) {
    evento.preventDefault();
    const atleta = atletaControl.consultar(visao.valor("#atletaInscricao"));
    const competicao = compControl.consultar(visao.valor("#competicaoInscricao"));

    if (atleta !== null && competicao !== null) {
        const mensagem = inscricaoControl.inscrever(atleta, competicao);
        visao.escrever("#mensagem", mensagem);
        if (mensagem === "Inscrição realizada com sucesso.") {
            visao.removerClasse("#mensagem", "erro");
            visao.adicionarClasse("#mensagem", "sucesso");
            salvarSistema(atletaControl, compControl, inscricaoControl);
        } else {
            visao.removerClasse("#mensagem", "sucesso");
            visao.adicionarClasse("#mensagem", "erro");
        }
        desenharLista();
    }
}

function iniciar() {
    const sistema = carregarSistema();
    atletaControl = sistema.atletaControl;
    compControl = sistema.compControl;
    inscricaoControl = sistema.inscricaoControl;

    preencherSelects();
    visao.elemento("#formInscricao").addEventListener("submit", inscrever);

    desenharLista();
}

iniciar();
