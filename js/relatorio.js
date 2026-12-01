/*
 * Controller da página "Relatórios".
 * Três abas: por competição, por atleta e relatório geral. Usa somente a view
 * (Visao) e os controllers existentes (consultar, contagens e os vetores),
 * sem alterar nenhuma regra de negócio.
 */

import { Visao } from "./visao.js";
import { carregarSistema, salvarSistema } from "./controle.js";

const visao = new Visao();

let atletaControl;
let compControl;
let inscricaoControl;

/* Preenche os selects de competição e de atleta. */
function preencherSelects() {
    const opcoesCompeticoes = [];
    const competicoes = compControl.competicoes;
    for (let i = 0; i < competicoes.length; i++) {
        opcoesCompeticoes.push({ valor: competicoes[i].id, texto: competicoes[i].nome });
    }
    visao.preencherSelect("#relCompeticao", opcoesCompeticoes, "Selecione a competição", true);

    const opcoesAtletas = [];
    const atletas = atletaControl.atletas;
    for (let i = 0; i < atletas.length; i++) {
        opcoesAtletas.push({ valor: atletas[i].id, texto: atletas[i].nome });
    }
    visao.preencherSelect("#relAtleta", opcoesAtletas, "Selecione o atleta", true);
}

/* Aba "Por competição": resumo da competição e a lista de participantes. */
function desenharCompeticao() {
    const competicao = compControl.consultar(visao.valor("#relCompeticao"));

    let modalidade = "-";
    let data = "-";
    let distancia = "-";
    let local = "-";
    let limite = "-";
    let inscritos = 0;

    if (competicao !== null) {
        modalidade = competicao.modalidade;
        data = competicao.data;
        distancia = competicao.distancia + " km";
        local = competicao.local;
        limite = competicao.maxParticipantes;
        inscritos = inscricaoControl.contarPorCompeticao(competicao.id);
    }

    visao.escrever("#relModalidade", modalidade);
    visao.escrever("#relInscritos", inscritos);
    visao.escrever("#relData", data);
    visao.escrever("#relDistancia", distancia);
    visao.escrever("#relLocal", local);
    visao.escrever("#relLimite", limite);

    visao.limparTabela("#tabelaParticipantes");
    if (competicao !== null) {
        if (inscritos === 0) {
            visao.adicionarAviso("#tabelaParticipantes", "Esta competição ainda não possui inscrições.", 6);
        } else {
            const inscricoes = inscricaoControl.filtrarPorCompeticao(competicao.id);
            for (let i = 0; i < inscricoes.length; i++) {
                const atleta = atletaControl.consultar(inscricoes[i].atletaId);
                if (atleta !== null) {
                    const acoes = visao.criarGrupoAcoes();
                    visao.adicionarBotaoAoGrupo(acoes, "Excluir", atleta.id, removerAtletaDaCompeticao);
                    visao.adicionarLinha("#tabelaParticipantes", [atleta.id, atleta.nome,
                        atleta.idade, atleta.nacionalidade, atleta.modalidade, acoes]);
                }
            }
        }
    }
}

/* Aba "Por atleta": competições em que o atleta está inscrito. */
function desenharAtleta() {
    visao.limparTabela("#tabelaAtletaCompeticoes");
    const atleta = atletaControl.consultar(visao.valor("#relAtleta"));
    if (atleta !== null) {
        const inscricoes = inscricaoControl.filtrarPorAtleta(atleta.id);
        let encontradas = 0;
        for (let i = 0; i < inscricoes.length; i++) {
            const competicao = compControl.consultar(inscricoes[i].competicaoId);
            if (competicao !== null) {
                const acoes = visao.criarGrupoAcoes();
                visao.adicionarBotaoAoGrupo(acoes, "Excluir", competicao.id, removerCompeticaoDoAtleta);
                visao.adicionarLinha("#tabelaAtletaCompeticoes", [competicao.id, competicao.nome,
                    competicao.modalidade, competicao.data, acoes]);
                encontradas = encontradas + 1;
            }
        }
        if (encontradas === 0) {
            visao.adicionarAviso("#tabelaAtletaCompeticoes", "Este atleta não possui inscrições.", 5);
        }
    }
}

function removerAtletaDaCompeticao(atletaId) {
    const competicaoId = visao.valor("#relCompeticao");
    if (confirm("Deseja remover este atleta da competição?")) {
        inscricaoControl.removerInscricao(atletaId, competicaoId);
        salvarSistema(atletaControl, compControl, inscricaoControl);
        desenharCompeticao();
    }
}

function removerCompeticaoDoAtleta(competicaoId) {
    const atletaId = visao.valor("#relAtleta");
    if (confirm("Deseja remover esta competição do atleta?")) {
        inscricaoControl.removerInscricao(atletaId, competicaoId);
        salvarSistema(atletaControl, compControl, inscricaoControl);
        desenharAtleta();
    }
}

/* Aba "Relatório Geral": totais e vagas por competição. */
function desenharGeral() {
    const competicoes = compControl.competicoes;
    visao.escrever("#geralCompeticoes", competicoes.length);
    visao.escrever("#geralAtletas", atletaControl.atletas.length);
    visao.escrever("#geralInscricoes", inscricaoControl.inscricoes.length);

    visao.limparTabela("#tabelaGeral");
    if (competicoes.length === 0) {
        visao.adicionarAviso("#tabelaGeral", "Nenhuma competição cadastrada.", 5);
    }
    for (let i = 0; i < competicoes.length; i++) {
        const inscritos = inscricaoControl.contarPorCompeticao(competicoes[i].id);
        const vagas = competicoes[i].maxParticipantes - inscritos;
        visao.adicionarLinha("#tabelaGeral", [competicoes[i].id, competicoes[i].nome,
            competicoes[i].modalidade, inscritos, vagas + " de " + competicoes[i].maxParticipantes]);
    }
}

/* Marca a aba clicada como ativa e mostra o painel correspondente. */
function trocarAba(nome) {
    visao.removerClasse("#abaCompeticao", "ativa");
    visao.removerClasse("#abaAtleta", "ativa");
    visao.removerClasse("#abaGeral", "ativa");

    if (nome === "Competicao") {
        visao.adicionarClasse("#abaCompeticao", "ativa");
        visao.mostrar("#painelCompeticao", true);
        visao.mostrar("#painelAtleta", false);
        visao.mostrar("#painelGeral", false);
        desenharCompeticao();
    } else if (nome === "Atleta") {
        visao.adicionarClasse("#abaAtleta", "ativa");
        visao.mostrar("#painelCompeticao", false);
        visao.mostrar("#painelAtleta", true);
        visao.mostrar("#painelGeral", false);
        desenharAtleta();
    } else {
        visao.adicionarClasse("#abaGeral", "ativa");
        visao.mostrar("#painelCompeticao", false);
        visao.mostrar("#painelAtleta", false);
        visao.mostrar("#painelGeral", true);
        desenharGeral();
    }
}

function iniciar() {
    const sistema = carregarSistema();
    atletaControl = sistema.atletaControl;
    compControl = sistema.compControl;
    inscricaoControl = sistema.inscricaoControl;

    preencherSelects();
    visao.elemento("#relCompeticao").addEventListener("change", desenharCompeticao);
    visao.elemento("#relAtleta").addEventListener("change", desenharAtleta);
    visao.elemento("#abaCompeticao").addEventListener("click", function () { trocarAba("Competicao"); });
    visao.elemento("#abaAtleta").addEventListener("click", function () { trocarAba("Atleta"); });
    visao.elemento("#abaGeral").addEventListener("click", function () { trocarAba("Geral"); });

    desenharCompeticao();
}

iniciar();
