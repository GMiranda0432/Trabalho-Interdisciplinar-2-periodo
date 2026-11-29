import { View } from "./view.js";

/* View da Inscrição — herda a View base (js/views/view.js) e só cuida do DOM.
   Responsável por: montar o select de competições, desenhar a lista de atletas
   com checkbox e ler quais atletas foram marcados. */
class InscricaoView extends View {
  preencherCompeticoes(competicoes) {
    this.preencherSelectDeObjetos("#competicao", competicoes, "Selecione a competição");
  }
  mostrarMensagemAtletas(texto) {
    this.preencherTabela("#listaAtletasInscricao", [], () => "", 8, texto);
  }
  mostrarAtletas(atletas) {
    this.preencherTabela("#listaAtletasInscricao", atletas, (atleta) => {
      const checkbox = document.createElement("input");
      checkbox.className = "check-atleta";
      checkbox.type = "checkbox";
      checkbox.value = atleta.id;
      return this.criarLinha([
        checkbox, atleta.id, atleta.nome, atleta.cpf, atleta.idade,
        atleta.email, atleta.modalidade, atleta.peso,
      ]);
    }, 8, "Nenhum atleta disponível para esta modalidade.");
  }
  mostrarVagas(inscritos, limite) {
    this.escrever("#resumoVagas", `${inscritos} de ${limite} vagas preenchidas`);
  }
  ativarBotao(ativo) {
    const botao = this.elemento("#btnInscrever");
    if (botao) botao.disabled = !ativo;
  }
  ativarSecao(ativo) {
    this.alternarClasse(".secao-atletas", "desativada", !ativo);
  }
  lerAtletasSelecionados() {
    return this.elementos(".check-atleta:checked").map((caixa) => Number(caixa.value));
  }
}

export default InscricaoView;
