/* ============================================================
   script.js — núcleo compartilhado + entry point (Visão Geral)

   Arquitetura MVC:
   - Model  -> js/models/*        (regras e dados; nunca toca no DOM)
   - View   -> aqui (classe base) + js/views/*  (única camada que toca no DOM)
   - Control-> js/controllers/*   (regras de negócio; nunca toca no DOM)
   - Páginas-> js/pags/*          (ligam View + Controller para cada tela)

   Toda a manipulação de DOM acontece exclusivamente na camada de
   visualização (classe View abaixo e suas subclasses em js/views).
   ============================================================ */

import Atleta from "./models/atleta.js";
import Competicao from "./models/comp.js";
import Maratona from "./models/marat.js";
import TrailRunning from "./models/trail.js";
import Inscricao from "./models/inscricao.js";
import AtletaController from "./controllers/atletaControl.js";
import CompeticaoController from "./controllers/compControl.js";

/* ============================================================
   VIEW BASE — única camada autorizada a manipular o DOM
   ============================================================ */
export class View {
    constructor(raiz = document) {
        this.raiz = raiz;
    }

    elemento(seletor) {
        return this.raiz.querySelector(seletor);
    }

    elementos(seletor) {
        return Array.from(this.raiz.querySelectorAll(seletor));
    }

    lerValor(seletor) {
        const el = this.elemento(seletor);
        return el ? el.value.trim() : "";
    }

    definirValor(seletor, valor) {
        const el = this.elemento(seletor);
        if (el) el.value = valor ?? "";
    }

    escrever(seletor, texto) {
        const el = this.elemento(seletor);
        if (el) el.textContent = texto;
    }

    exibir(seletor) {
        const el = this.elemento(seletor);
        if (el) el.classList.remove("oculto");
    }

    ocultar(seletor) {
        const el = this.elemento(seletor);
        if (el) el.classList.add("oculto");
    }
    alternarClasse(seletor, classe, ativo) {
        const el = this.elemento(seletor);
        if (el) el.classList.toggle(classe, ativo);
    }
    abrirModal(seletor) {
        this.alternarClasse(seletor, "aberto", true);
    }

    fecharModal(seletor) {
        this.alternarClasse(seletor, "aberto", false);
    }
    ligar(seletor, evento, tratador) {
        const el = this.elemento(seletor);
        if (el) el.addEventListener(evento, tratador);
    }
    delegar(seletor, evento, seletorAlvo, tratador) {
        const raiz = this.elemento(seletor);
        if (raiz) {
            raiz.addEventListener(evento, (e) => {
                const alvo = e.target.closest(seletorAlvo);
                if (alvo) tratador(alvo);
            });
        }
    }
    dado(elemento, chave) {
        return elemento.dataset[chave];
    }
    lerIdDaUrl() {
        return Number(new URLSearchParams(window.location.search).get("id"));
    }
    escapar(texto) {
        const mapa = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
        return String(texto ?? "").replace(/[&<>"']/g, (c) => mapa[c]);
    }
    preencherSelect(seletor, itens, opcaoNeutra) {
        const select = this.elemento(seletor);
        if (select) {
            const opcoes = [];
            if (opcaoNeutra) opcoes.push(`<option value="">${this.escapar(opcaoNeutra)}</option>`);
            itens.forEach((item) => opcoes.push(item));
            select.innerHTML = opcoes.join("");
        }
    }
    preencherSelectDeObjetos(seletor, itens, opcaoNeutra) {
        const opcoes = itens.map((item) => `<option value="${this.escapar(item.id)}">${this.escapar(item.nome)}</option>`);
        this.preencherSelect(seletor, opcoes, opcaoNeutra);
    }
    preencherTabela(seletor, itens, criarLinha, colspan, mensagemVazia) {
        const corpo = this.elemento(seletor);
        if (corpo) {
            if (!itens.length) {
                corpo.innerHTML = `<tr><td class="tabela-vazia" colspan="${colspan}">${this.escapar(mensagemVazia)}</td></tr>`;
            } else {
                corpo.innerHTML = itens.map(criarLinha).join("");
            }
        }
    }
}

/* ============================================================
   FÁBRICAS — convertem objetos simples em instâncias de Model
   ============================================================ */
export function dataCompleta(dataIso) {
    let completa = false;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dataIso ?? "")) {
        const [ano, mes, dia] = dataIso.split("-").map(Number);
        const data = new Date(ano, mes - 1, dia);
        if (data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia) {
            completa = true;
        }
    }
    return completa;
}
export function calcularIdade(dataNascimento) {
    let idade = 0;
    if (dataCompleta(dataNascimento)) {
        const [ano, mes, dia] = dataNascimento.split("-").map(Number);
        const nascimento = new Date(ano, mes - 1, dia);
        const hoje = new Date();
        idade = hoje.getFullYear() - nascimento.getFullYear();
        const diferencaMeses = hoje.getMonth() - nascimento.getMonth();
        if (diferencaMeses < 0) {
            idade--;
        } else if (diferencaMeses === 0) {
            if (hoje.getDate() < nascimento.getDate()) {
                idade--;
            }
        }
    }
    return idade;
}
export function dataAproximada(idade) {
    return `${new Date().getFullYear() - Number(idade)}-01-01`;
}
export function somenteLetrasEEspacos(valor) {
    const texto = String(valor ?? "").trim();
    let valido = false;
    if (texto !== "" && /^[A-Za-zÀ-ÖØ-öø-ÿ ]+$/.test(texto)) {
        valido = true;
    }
    return valido;
}
export function emailValido(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(valor ?? "").trim());
}
export function mascararCpf(valor) {
    const digitos = String(valor ?? "").replace(/\D/g, "").slice(0, 11);
    let formatado = digitos;
    if (digitos.length > 9) {
        formatado = `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`;
    } else if (digitos.length > 6) {
        formatado = `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`;
    } else if (digitos.length > 3) {
        formatado = `${digitos.slice(0, 3)}.${digitos.slice(3)}`;
    }
    return formatado;
}
export function validarAtleta(dados) {
    let erro = "";
    if (!dados.nome) {
        erro = "Informe o nome do atleta.";
    } else if (!somenteLetrasEEspacos(dados.nome)) {
        erro = "O nome deve conter apenas letras e espaços (sem números).";
    }
    else if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(dados.cpf)) {
        erro = "Informe um CPF com 11 números no formato 000.000.000-00.";
    }
    else if (!dataCompleta(dados.nascimento)) {
        erro = "Informe a data de nascimento completa (dia, mês e ano).";
    }
    else if (dados.idade < 18 || dados.idade > 100) {
        erro = "O ano de nascimento deve resultar em maior que 18 e menor que 100 anos.";
    }
    else if (!dados.modalidade) {
        erro = "Selecione a modalidade.";
    } else if (!dados.email) {
        erro = "Informe o e-mail.";
    } else if (!emailValido(dados.email)) {
        erro = "Informe um e-mail válido (ex.: nome@dominio.com).";
    } else if (!(dados.peso > 0)) {
        erro = "O peso deve ser um valor positivo.";
    }
    return erro;
}
export function validarCompeticao(dados) {
    let erro = "";
    if (!dados.nome) {
        erro = "Informe o nome da competição.";
    }
    else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dados.data)) {
        erro = "Informe a data da competição completa (dia, mês e ano).";
    }
    else if (dados.horarioFim && !dados.horarioInicio) {
        erro = "Informe o horário inicial da competição.";
    } else if (dados.horarioFim && dados.horarioFim <= dados.horarioInicio) {
        erro = "O horário final deve ser maior que o horário inicial.";
    } else if (!dados.local) {
        erro = "Informe o local da competição.";
    } else if (!dados.tipo) {
        erro = "Selecione o tipo de corrida.";
    }
    else if (!(dados.distancia > 0)) {
        erro = "A distância deve ser um valor positivo.";
    }
    else if (dados.altimetriaInformada && !(dados.altimetria > 0)) {
        erro = "A altimetria deve ser um valor positivo.";
    }
    else if (dados.pontosHidratacao < 0) {
        erro = "Os pontos de hidratação não podem ser negativos.";
    }
    return erro;
}
export function paraDataBr(iso) {
    if (!iso || !iso.includes("-")) return iso ?? "";
    const [ano, mes, dia] = iso.split("-");
    return `${dia}/${mes}/${ano}`;
}
export function paraDataIso(br) {
    if (!br || !br.includes("/")) return br ?? "";
    const [dia, mes, ano] = br.split("/");
    return `${ano}-${mes}-${dia}`;
}
export function proximoId(itens) {
    return itens.reduce((maior, item) => Math.max(maior, Number(item.id) || 0), 0) + 1;
}

export function criarAtleta(dados) {
    const idade = dados.idade ?? calcularIdade(dados.dataNascimento);
    return new Atleta(
        dados.id,
        Number(idade),
        dados.cpf,
        dados.nome,
        dados.email,
        dados.modalidade,
        Number(dados.peso)
    );
}

export function criarCompeticao(dados) {
    if (dados.tipo === "TrailRunning" || "checkPoint" in dados) {
        return new TrailRunning(
            dados.id, dados.horario, dados.data, dados.nome, dados.local,
            Number(dados.distancia), Number(dados.altimetria),
            dados.checkPoint, dados.grauDificuldade, dados.climaEsperado
        );
    }
    return new Maratona(
        dados.id, dados.horario, dados.data, dados.nome, dados.local,
        Number(dados.distancia), Number(dados.altimetria),
        dados.objetivo, dados.fechamentoVias, Number(dados.pontosHidratacao)
    );
}
export function hidratarInscricoes(inscricoes) {
    return (inscricoes ?? []).map((i) => new Inscricao(i.competicaoId, i.atletaId));
}
export function criarInscricao(competicaoId, atletaId) {
    return new Inscricao(competicaoId, atletaId);
}
export function hidratar(controladorAtleta, controladorCompeticao, dados) {
    if (controladorAtleta) {
        (dados.atletas ?? []).forEach((a) => controladorAtleta.cadastrarAtleta(criarAtleta(a)));
    }
    if (controladorCompeticao) {
        (dados.competicoes ?? []).forEach((c) => controladorCompeticao.cadastrarCompeticao(criarCompeticao(c)));
    }
}
export async function carregarSistema(caminhoJson) {
    let dados;
    try {
        dados = await Armazenamento.carregar(caminhoJson);
    } catch (erro) {
        throw new Error(`Não foi possível carregar os dados (${caminhoJson}). Verifique se o servidor está em execução.`, { cause: erro });
    }
    const atletaControl = new AtletaController();
    const compControl = new CompeticaoController();
    hidratar(atletaControl, compControl, dados);
    dados.inscricoes = hidratarInscricoes(dados.inscricoes);
    return { dados, atletaControl, compControl };
}
export function tratarErroCarregamento(erro) {
    console.error("Falha ao inicializar a página:", erro);
    alert(erro?.message ?? "Falha ao carregar os dados. Recarregue a página.");
}
export function contarInscritos(inscricoes, competicaoId) {
    return inscricoes.filter((i) => Number(i.competicaoId) === Number(competicaoId)).length;
}

/* ============================================================
   PERSISTÊNCIA — localStorage com carga inicial de data/dados.json
   ============================================================ */
export const Armazenamento = {
    salvar(dados) {
        if (dados.atletas !== undefined) localStorage.setItem("atletas", JSON.stringify(dados.atletas));
        if (dados.competicoes !== undefined) localStorage.setItem("competicoes", JSON.stringify(dados.competicoes));
        if (dados.inscricoes !== undefined) localStorage.setItem("inscricoes", JSON.stringify(dados.inscricoes));
    },

    ler() {
        const atletas = localStorage.getItem("atletas");
        if (!atletas) return null;
        return {
            atletas: JSON.parse(atletas),
            competicoes: JSON.parse(localStorage.getItem("competicoes") ?? "[]"),
            inscricoes: JSON.parse(localStorage.getItem("inscricoes") ?? "[]"),
        };
    },
    async carregar(caminhoJson) {
        const salvo = this.ler();
        if (salvo) return salvo;
        const resposta = await fetch(caminhoJson);
        const dados = await resposta.json();
        dados.inscricoes = dados.inscricoes ?? [];
        this.salvar(dados);
        return dados;
    },
};

/* ============================================================
   ENTRY POINT — Visão Geral (index.html)
   Executado apenas quando a página possui os contadores.
   ============================================================ */
async function iniciarVisaoGeral() {
    const view = new View();
    try {
        const { atletaControl, compControl } = await carregarSistema("data/dados.json");
        view.escrever("#quantidadeAtletas", atletaControl.vetAtletas.length);
        view.escrever("#quantidadeCompeticoes", compControl.vetCompeticoes.length);
    } catch (erro) {
        console.error("Falha ao carregar os dados:", erro);
        view.escrever("#quantidadeAtletas", "0");
        view.escrever("#quantidadeCompeticoes", "0");
    }
}

if (document.querySelector("#quantidadeAtletas")) {
    iniciarVisaoGeral();
}
