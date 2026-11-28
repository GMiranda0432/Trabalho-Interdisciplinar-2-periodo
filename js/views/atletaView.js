import { View, calcularIdade, dataAproximada, mascararCpf } from "../script.js";

/* View do Atleta — herda a base compartilhada (script.js) e só cuida do DOM.
   Ou seja: é a única camada que lê e escreve no HTML desta tela. */
class AtletaView extends View {
  lerIdAtleta() {
    return Number(this.lerValor("#atletaId"));
  }
  lerAtleta() {
    const nascimento = this.lerValor("#atletaNascimento");
    return {
      nascimento: nascimento,
      idade: calcularIdade(nascimento),
      cpf: mascararCpf(this.lerValor("#atletaCpf")),
      nome: this.lerValor("#atletaNome"),
      email: this.lerValor("#atletaEmail"),
      modalidade: this.lerValor("#atletaModalidade"),
      peso: Number(this.lerValor("#atletaPeso")),
    };
  }
  aplicarMascaraCpf() {
    this.ligar("#atletaCpf", "input", () => {
      const campo = this.elemento("#atletaCpf");
      if (campo) campo.value = mascararCpf(campo.value);
    });
  }
  lerBusca() {
    return this.lerValor("#buscaId");
  }

  lerModalidade() {
    return this.lerValor("#filtroModalidade");
  }
  preencherAtleta(atleta) {
    this.definirValor("#atletaId", atleta.id);
    this.definirValor("#atletaNome", atleta.nome);
    this.definirValor("#atletaCpf", atleta.cpf);
    this.definirValor("#atletaNascimento", dataAproximada(atleta.idade));
    this.definirValor("#atletaEmail", atleta.email);
    this.definirValor("#atletaModalidade", atleta.modalidade);
    this.definirValor("#atletaPeso", atleta.peso);
  }
  mostrarTabela(atletas) {
    this.preencherTabela("#listaAtletas", atletas, (a) => `
      <tr>
        <td>${this.escapar(a.id)}</td>
        <td>${this.escapar(a.nome)}</td>
        <td>${this.escapar(a.cpf)}</td>
        <td>${this.escapar(a.idade)}</td>
        <td>${this.escapar(a.modalidade)}</td>
        <td>
          <div class="col-acoes">
            <a class="acao acao-editar" href="editAtleta.html?id=${encodeURIComponent(a.id)}">Editar</a>
            <button class="acao acao-excluir" type="button" data-id="${this.escapar(a.id)}" data-nome="${this.escapar(a.nome)}">Excluir</button>
          </div>
        </td>
      </tr>`, 6, "Nenhum atleta encontrado.");
  }

  mostrarResumo(exibidos, total) {
    this.escrever("#resumoAtletas", `Exibindo ${exibidos} de ${total} atletas`);
  }
  confirmarExclusao(nome) {
    this.escrever("#mensagemExclusao", `Deseja realmente excluir ${nome}?`);
    this.abrirModal("#modalAtleta");
  }
}

export default AtletaView;
