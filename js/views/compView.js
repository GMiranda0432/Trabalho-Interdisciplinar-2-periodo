import { View, paraDataBr, paraDataIso } from "../script.js";

/* View da Competição — herda a base compartilhada (script.js) e só cuida do DOM */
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
    const inicio = this.lerValor("#compHorario");
    const fim = this.lerValor("#compHorarioFim");
    const altimetriaInformada = this.lerValor("#compAltimetria") !== "";
    return {
      tipo: this.lerTipo(),
      horarioInicio: inicio,
      horarioFim: fim,
      horario: fim ? `${inicio} - ${fim}` : inicio,
      data: paraDataBr(this.lerValor("#compData")),
      nome: this.lerValor("#compNome"),
      local: this.lerValor("#compLocal"),
      distancia: Number(this.lerValor("#compDistancia")),
      altimetria: Number(this.lerValor("#compAltimetria")),
      altimetriaInformada: altimetriaInformada,
      objetivo: this.lerValor("#compObjetivo"),
      fechamentoVias: this.lerValor("#compFechamentoVias"),
      pontosHidratacao: Number(this.lerValor("#compPontosHidratacao")),
      checkPoint: this.lerValor("#compCheckPoint"),
      grauDificuldade: this.lerValor("#compGrauDificuldade"),
      climaEsperado: this.lerValor("#compClimaEsperado"),
    };
  }
  alternarCamposTipo() {
    const tipo = this.lerTipo();
    const maratona = tipo !== "TrailRunning";
    this.alternarClasse(".campos-maratona", "oculto", !maratona);
    this.alternarClasse(".campos-trail", "oculto", maratona);
  }
  preencherCompeticao(comp) {
    const [inicio, fim] = String(comp.horario ?? "").split(" - ");
    this.definirValor("#compId", comp.id);
    this.definirValor("#tipo", comp.constructor.name);
    this.definirValor("#compNome", comp.nome);
    this.definirValor("#compData", paraDataIso(comp.data));
    this.definirValor("#compLocal", comp.local);
    this.definirValor("#compHorario", inicio ?? "");
    this.definirValor("#compHorarioFim", fim ?? "");
    this.definirValor("#compDistancia", comp.distancia);
    this.definirValor("#compAltimetria", comp.altimetria);
    this.definirValor("#compObjetivo", comp.objetivo ?? "");
    this.definirValor("#compFechamentoVias", comp.fechamentoVias ?? "");
    this.definirValor("#compPontosHidratacao", comp.pontosHidratacao ?? "");
    this.definirValor("#compCheckPoint", comp.checkPoint ?? "");
    this.definirValor("#compGrauDificuldade", comp.grauDificuldade ?? "");
    this.definirValor("#compClimaEsperado", comp.climaEsperado ?? "");
    this.alternarCamposTipo();
  }
  mostrarTabela(competicoes) {
    this.preencherTabela("#listaCompeticoes", competicoes, (c) => `
      <tr>
        <td>${this.escapar(c.id)}</td>
        <td>${this.escapar(c.nome)}</td>
        <td>${this.escapar(c.local)}</td>
        <td>${this.escapar(c.data)}</td>
        <td>${this.escapar(c.modalidade)}</td>
        <td>
          <div class="col-acoes">
            <a class="acao acao-editar" href="editComp.html?id=${encodeURIComponent(c.id)}">Editar</a>
            <button class="acao acao-excluir" type="button" data-id="${this.escapar(c.id)}" data-nome="${this.escapar(c.nome)}">Excluir</button>
          </div>
        </td>
      </tr>`, 6, "Nenhuma competição encontrada.");
  }

  mostrarResumo(exibidos, total) {
    this.escrever("#resumoCompeticoes", `Exibindo ${exibidos} de ${total} competições`);
  }

  confirmarExclusao(nome) {
    this.escrever("#mensagemExclusao", `Deseja realmente excluir ${nome}?`);
    this.abrirModal("#modalCompeticao");
  }
  mostrarParticipantes(atletas) {
    this.preencherTabela("#tabelaParticipantes", atletas, (a) => `
      <tr>
        <td>${this.escapar(a.id)}</td>
        <td>${this.escapar(a.nome)}</td>
        <td>${this.escapar(a.idade)}</td>
        <td>${this.escapar(a.modalidade)}</td>
      </tr>`, 4, "Nenhum atleta inscrito nesta competição.");
  }

  mostrarResumoCompeticao(comp, inscritos) {
    this.escrever("#relModalidade", comp ? comp.modalidade : "-");
    this.escrever("#relInscritos", inscritos);
    this.escrever("#relData", comp ? comp.data : "-");
    this.escrever("#relDistancia", comp ? `${comp.distancia} km` : "-");
    this.escrever("#relLocal", comp ? comp.local : "-");
  }

  mostrarRelatorioGeral(itens, totais) {
    this.escrever("#geralCompeticoes", totais.competicoes);
    this.escrever("#geralAtletas", totais.atletas);
    this.escrever("#geralInscricoes", totais.inscricoes);
    this.preencherTabela("#tabelaGeral", itens, (i) => `
      <tr>
        <td>${this.escapar(i.id)}</td>
        <td>${this.escapar(i.nome)}</td>
        <td>${this.escapar(i.modalidade)}</td>
        <td>${this.escapar(i.inscritos)}</td>
      </tr>`, 4, "Nenhuma competição cadastrada.");
  }
}

export default CompView;
