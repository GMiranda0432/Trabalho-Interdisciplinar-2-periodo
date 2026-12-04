import { Visao } from "./Visao.js";
import { carregarSistema } from "../controllers/Sistema.js";

const visao = new Visao();

let atletaControl;
let compControl;
let inscricaoControl;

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

function desenharCompeticao() {
    const relatorio = compControl.gerarRelatorioPorCompeticao(visao.valor("#relCompeticao"));

    let modalidade = "-";
    let data = "-";
    let distancia = "-";
    let local = "-";
    let limite = "-";
    let inscritos = 0;

    if (relatorio !== null) {
        const competicao = relatorio.competicao;
        modalidade = competicao.modalidade;
        data = competicao.data;
        distancia = competicao.distancia + " km";
        local = competicao.local;
        limite = competicao.maxParticipantes;
        inscritos = relatorio.inscritos;
    }

    visao.escrever("#relModalidade", modalidade);
    visao.escrever("#relInscritos", inscritos);
    visao.escrever("#relData", data);
    visao.escrever("#relDistancia", distancia);
    visao.escrever("#relLocal", local);
    visao.escrever("#relLimite", limite);

    visao.limparTabela("#tabelaParticipantes");
    if (relatorio === null) {
        return;
    }
    if (relatorio.participantes.length === 0) {
        visao.adicionarAviso("#tabelaParticipantes", "Esta competição ainda não possui inscrições.", 6);
    } else {
        for (let i = 0; i < relatorio.participantes.length; i++) {
            const atleta = relatorio.participantes[i];
            const acoes = visao.criarGrupoAcoes();
            visao.adicionarBotaoAoGrupo(acoes, "Excluir", atleta.id, removerAtletaDaCompeticao);
            visao.adicionarLinha("#tabelaParticipantes", [atleta.id, atleta.nome,
                atleta.idade, atleta.nacionalidade, atleta.modalidade, acoes]);
        }
    }
}

function desenharAtleta() {
    visao.limparTabela("#tabelaAtletaCompeticoes");
    const relatorio = atletaControl.gerarRelatorioPorAtleta(visao.valor("#relAtleta"));
    if (relatorio === null) {
        return;
    }
    if (relatorio.competicoes.length === 0) {
        visao.adicionarAviso("#tabelaAtletaCompeticoes", "Este atleta não possui inscrições.", 5);
        return;
    }
    for (let i = 0; i < relatorio.competicoes.length; i++) {
        const competicao = relatorio.competicoes[i];
        const acoes = visao.criarGrupoAcoes();
        visao.adicionarBotaoAoGrupo(acoes, "Excluir", competicao.id, removerCompeticaoDoAtleta);
        visao.adicionarLinha("#tabelaAtletaCompeticoes", [competicao.id, competicao.nome,
            competicao.modalidade, competicao.data, acoes]);
    }
}

function removerAtletaDaCompeticao(atletaId) {
    const competicaoId = visao.valor("#relCompeticao");
    if (confirm("Deseja remover este atleta da competição?")) {
        inscricaoControl.removerInscricao(atletaId, competicaoId);
        desenharCompeticao();
    }
}

function removerCompeticaoDoAtleta(competicaoId) {
    const atletaId = visao.valor("#relAtleta");
    if (confirm("Deseja remover esta competição do atleta?")) {
        inscricaoControl.removerInscricao(atletaId, competicaoId);
        desenharAtleta();
    }
}

function desenharGeral() {
    const relatorio = compControl.gerarRelatorioGeral();
    visao.escrever("#geralCompeticoes", relatorio.totalCompeticoes);
    visao.escrever("#geralAtletas", relatorio.totalAtletas);
    visao.escrever("#geralInscricoes", relatorio.totalInscricoes);

    visao.limparTabela("#tabelaGeral");
    if (relatorio.competicoes.length === 0) {
        visao.adicionarAviso("#tabelaGeral", "Nenhuma competição cadastrada.", 5);
        return;
    }
    for (let i = 0; i < relatorio.competicoes.length; i++) {
        const competicao = relatorio.competicoes[i];
        visao.adicionarLinha("#tabelaGeral", [competicao.id, competicao.nome,
            competicao.modalidade, competicao.inscritos,
            competicao.vagasDisponiveis + " de " + competicao.maxParticipantes]);
    }
}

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
