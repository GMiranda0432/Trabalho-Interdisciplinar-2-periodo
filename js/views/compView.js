/* View de Competição — herda a View base e cuida só do DOM desta tela:
   lê o formulário, alterna os campos conforme a modalidade e desenha tabelas e resumos. */
import { View } from "./view.js";
import { paraDataBr, paraDataIso } from "../nucleo/utils.js";
import { modalidades } from "../nucleo/registroCompeticoes.js";

class CompView extends View {
  lerIdCompeticao() {
    return Number(this.lerValor("#compId"));
  }
  lerTipo() {
    return this.lerValor("#tipo");
  }
  lerBusca() {
    return this.lerValor("#buscaId");
  }

  lerTipoFiltro() {
    return this.lerValor("#filtroTipo");
  }
  lerCompeticao() {
    const altimetriaTexto = this.lerValor("#compAltimetria");
    const pontosTexto = this.lerValor("#compPontosHidratacao");
    return {
      tipo: this.lerTipo(),
      horarioInicio: this.lerValor("#compHorario"),
      horarioFim: this.lerValor("#compHorarioFim"),
      data: this.lerValor("#compData"),
      nome: this.lerValor("#compNome"),
      local: this.lerValor("#compLocal"),
      distancia: Number(this.lerValor("#compDistancia")),
      altimetria: altimetriaTexto === "" ? 0 : Number(altimetriaTexto),
      altimetriaInformada: altimetriaTexto !== "",
      maxParticipantes: Number(this.lerValor("#compMaxParticipantes")),
      pontosHidratacao: pontosTexto === "" ? "" : Number(pontosTexto),
      ...Object.fromEntries(this.elementos("[data-campo-especifico]").map((campo) => [
        campo.dataset.campoEspecifico,
        campo.type === "number" && campo.value !== "" ? Number(campo.value) : campo.value.trim(),
      ])),
    };
  }

  prepararTipos() {
    this.preencherTipos("#tipo", "Escolha uma opção");
  }

  preencherTipos(seletor, textoInicial) {
    const opcoes = modalidades.map(({ tipo, nome }) => {
      const opcao = document.createElement("option");
      opcao.value = tipo;
      opcao.textContent = nome;
      return opcao;
    });
    this.preencherSelect(seletor, opcoes, textoInicial);
  }

  alternarCamposTipo() {
    const area = this.elemento("#camposEspecificos");
    const definicao = modalidades.find(({ tipo }) => tipo === this.lerTipo());
    if (area) {
      area.replaceChildren();
      if (definicao) {
        const titulo = document.createElement("h2");
        titulo.textContent = `Dados de ${definicao.nome}`;
        const grade = document.createElement("div");
        grade.className = "form-grade";
        definicao.campos.forEach((campo) => {
          const grupo = document.createElement("div");
          grupo.className = "campo-grupo";
          const label = document.createElement("label");
          const input = document.createElement("input");
          input.id = `campo-${campo.nome}`;
          input.dataset.campoEspecifico = campo.nome;
          input.className = "campo";
          input.type = campo.tipo ?? "text";
          input.placeholder = campo.exemplo ?? "";
          if (campo.min !== undefined) input.min = campo.min;
          if (campo.step !== undefined) input.step = campo.step;
          label.htmlFor = input.id;
          label.textContent = campo.rotulo;
          grupo.append(label, input);
          grade.append(grupo);
        });
        area.append(titulo, grade);
      }
    }
  }

  preencherCompeticao(comp) {
    this.prepararTipos();
    this.definirValor("#compId", comp.id);
    this.definirValor("#tipo", comp.tipo);
    this.definirValor("#compNome", comp.nome);
    this.definirValor("#compData", paraDataIso(comp.data));
    this.definirValor("#compLocal", comp.local);
    this.definirValor("#compHorario", comp.horarioInicio);
    this.definirValor("#compHorarioFim", comp.horarioFim);
    this.definirValor("#compDistancia", comp.distancia);
    this.definirValor("#compAltimetria", comp.altimetria || "");
    this.definirValor("#compMaxParticipantes", comp.maxParticipantes);
    this.alternarCamposTipo();
    modalidades.find(({ tipo }) => tipo === comp.tipo)?.campos.forEach((campo) => {
      this.definirValor(`#campo-${campo.nome}`, comp[campo.nome]);
    });
  }

  mostrarTabela(competicoes) {
    this.preencherTabela("#listaCompeticoes", competicoes, (competicao) => {
      const editar = document.createElement("a");
      editar.className = "acao acao-editar";
      editar.href = `editComp.html?id=${encodeURIComponent(competicao.id)}`;
      editar.setAttribute("aria-label", `Editar competição ${competicao.nome}`);
      editar.title = `Editar competição ${competicao.nome}`;
      const iconeEditar = document.createElement("i");
      iconeEditar.className = "bi bi-pencil";
      iconeEditar.setAttribute("aria-hidden", "true");
      editar.append(iconeEditar);
      const excluir = document.createElement("button");
      excluir.className = "acao acao-excluir";
      excluir.type = "button";
      excluir.dataset.id = competicao.id;
      excluir.dataset.nome = competicao.nome;
      excluir.setAttribute("aria-label", `Excluir competição ${competicao.nome}`);
      excluir.title = `Excluir competição ${competicao.nome}`;
      const iconeExcluir = document.createElement("i");
      iconeExcluir.className = "bi bi-trash3";
      iconeExcluir.setAttribute("aria-hidden", "true");
      excluir.append(iconeExcluir);
      const acoes = document.createElement("div");
      acoes.className = "col-acoes";
      acoes.append(editar, excluir);
      return this.criarLinha([
        competicao.id, competicao.nome, competicao.local, paraDataBr(competicao.data),
        competicao.modalidade, competicao.maxParticipantes, acoes,
      ]);
    }, 7, "Nenhuma competição encontrada.");
  }

  mostrarResumo(exibidos, total) {
    this.escrever("#resumoCompeticoes", `Exibindo ${exibidos} de ${total} competições`);
  }

  confirmarExclusao(nome) {
    this.escrever("#mensagemExclusao", `Deseja realmente excluir ${nome}?`);
    this.abrirModal("#modalCompeticao");
  }
  mostrarParticipantes(atletas) {
    this.preencherTabela("#tabelaParticipantes", atletas, (atleta) => (
      this.criarLinha([atleta.id, atleta.nome, atleta.idade, atleta.nacionalidade, atleta.modalidade])
    ), 5, "Nenhum atleta inscrito nesta competição.");
  }

  mostrarResumoCompeticao(comp, inscritos) {
    this.escrever("#relModalidade", comp ? comp.modalidade : "-");
    this.escrever("#relInscritos", inscritos);
    this.escrever("#relData", comp ? paraDataBr(comp.data) : "-");
    this.escrever("#relDistancia", comp ? `${comp.distancia} km` : "-");
    this.escrever("#relLocal", comp ? comp.local : "-");
    this.escrever("#relLimite", comp ? comp.maxParticipantes : "-");
  }

  mostrarRelatorioGeral(itens, totais) {
    this.escrever("#geralCompeticoes", totais.competicoes);
    this.escrever("#geralAtletas", totais.atletas);
    this.escrever("#geralInscricoes", totais.inscricoes);
    this.preencherTabela("#tabelaGeral", itens, (item) => (
      this.criarLinha([item.id, item.nome, item.modalidade, item.inscritos, item.vagas])
    ), 5, "Nenhuma competição cadastrada.");
  }

  mostrarCompeticoesDoAtleta(competicoes) {
    this.preencherTabela("#tabelaAtletaCompeticoes", competicoes, (competicao) => (
      this.criarLinha([
        competicao.id,
        competicao.nome,
        competicao.modalidade,
        paraDataBr(competicao.data),
      ])
    ), 4, "Este atleta ainda não possui inscrições.");
  }
}

export default CompView;
