import { View } from "../script.js";

/* View da Inscrição — herda a base compartilhada (script.js) e só cuida do DOM.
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
    this.preencherTabela("#listaAtletasInscricao", atletas, (atleta) => `
      <tr>
        <td><input class="check-atleta" type="checkbox" value="${this.escapar(atleta.id)}"></td>
        <td>${this.escapar(atleta.id)}</td>
        <td>${this.escapar(atleta.nome)}</td>
        <td>${this.escapar(atleta.cpf)}</td>
        <td>${this.escapar(atleta.idade)}</td>
        <td>${this.escapar(atleta.email)}</td>
        <td>${this.escapar(atleta.modalidade)}</td>
        <td>${this.escapar(atleta.peso)}</td>
      </tr>`, 8, "Nenhum atleta disponível para esta modalidade.");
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
